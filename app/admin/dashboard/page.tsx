// app/admin/dashboard/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { MessageSquare, Calendar, Users, Megaphone, Check, X } from 'lucide-react';
import styles from './dashboard.module.css';

interface Booking {
  id: string;
  client_name: string;
  client_phone: string;
  start_time: string;
  status: string;
  services: { name: string; price: number };
}

interface CalendarDay {
  isoString: string;
  dayLabel: string;
  dateNum: string;
}

const SHIFTS = ["09:00", "10:30", "12:00", "13:30", "15:00", "16:30", "18:00"];

export default function AdvancedAdminDashboard() {
  const [currentTab, setCurrentTab] = useState<'calendar' | 'clients' | 'broadcast'>('calendar');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [weekDays, setWeekDays] = useState<CalendarDay[]>([]);
  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Generate upcoming rolling 7 days for columns
    const daysArr: CalendarDay[] = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      daysArr.push({
        isoString: d.toISOString().split('T')[0],
        dayLabel: d.toLocaleDateString('en-US', { weekday: 'short' }),
        dateNum: d.getDate().toString(),
      });
    }
    setWeekDays(daysArr);
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    const { data } = await supabase
      .from('bookings')
      .select('id, client_name, client_phone, start_time, status, services(name, price)')
      .order('start_time', { ascending: true });
    
    if (data) setBookings(data as unknown as Booking[]);
    setLoading(false);
  }

  async function updateStatus(id: string, nextStatus: string) {
    const { error } = await supabase.from('bookings').update({ status: nextStatus }).eq('id', id);
    if (!error) fetchData();
  }

  // Deduplicate client listings from complete transaction rows
  const clientDirectory = Array.from(new Map(bookings.map(b => [b.client_phone, b])).values());

  // Execute continuous loop triggering WhatsApp web tabs sequentially 
  const triggerBroadcastQueue = () => {
    if (!broadcastMessage.trim()) return alert("Write a transmission note first.");
    
    clientDirectory.forEach((client, index) => {
      setTimeout(() => {
        const standardPhone = client.client_phone.replace(/\s+/g, '');
        const encodedText = encodeURIComponent(broadcastMessage);
        window.open(`https://wa.me/${standardPhone}?text=${encodedText}`, '_blank');
      }, index * 1200); // Sequence windows safely to protect browser resource threads
    });
  };

  if (loading) return <div style={{ padding: '60px', textAlign: 'center', color: '#8C8273' }}>Loading active matrix streams...</div>;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1>9craft Crew</h1>
          <p style={{ color: '#8C8273', fontSize: '0.9rem' }}>Studio control desk & CRM</p>
        </div>
        
        <div className={styles.adminNav}>
          <button onClick={() => setCurrentTab('calendar')} className={`${styles.navTab} ${currentTab === 'calendar' ? styles.activeTab : ''}`}><Calendar size={14} style={{ marginRight: '6px', inlineSize: 'auto' }} /> 7-Day Board</button>
          <button onClick={() => setCurrentTab('clients')} className={`${styles.navTab} ${currentTab === 'clients' ? styles.activeTab : ''}`}><Users size={14} style={{ marginRight: '6px', inlineSize: 'auto' }} /> Client List ({clientDirectory.length})</button>
          <button onClick={() => setCurrentTab('broadcast')} className={`${styles.navTab} ${currentTab === 'broadcast' ? styles.activeTab : ''}`}><Megaphone size={14} style={{ marginRight: '6px', inlineSize: 'auto' }} /> WhatsApp Blast</button>
        </div>
      </header>

      {/* VIEW PANEL 1: Dynamic 7-Day Operational Grid Column Mapping */}
      {currentTab === 'calendar' && (
        <div className={styles.weekMatrix}>
          {weekDays.map((day) => (
            <div key={day.isoString} className={styles.columnDay}>
              <div className={styles.columnHeader}>
                <h3>{day.dayLabel}</h3>
                <div>{day.dateNum}</div>
              </div>
              <div className={styles.slotsList}>
                {SHIFTS.map((timeSlot) => {
                  const match = bookings.find(b => {
                    const bIso = new Date(b.start_time).toISOString();
                    return bIso.startsWith(day.isoString) && bIso.substring(11, 16) === timeSlot && b.status !== 'cancelled';
                  });

                  if (match) {
                    const isPending = match.status === 'pending';
                    return (
                      <div key={timeSlot} className={`${styles.hourNode} ${styles.occupiedNode} ${isPending ? styles.pendingNode : styles.confirmedNode}`}>
                        <div style={{ display: 'flex', justifyContent: 'between', fontWeight: 'bold' }}>
                          <span>{timeSlot}</span>
                          <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: isPending ? '#D97706' : '#059669' }}>{match.status}</span>
                        </div>
                        <div className={styles.nodeClient}>{match.client_name}</div>
                        <div className={styles.nodeMeta}>{match.services?.name}</div>
                        
                        <a href={`https://wa.me/${match.client_phone.replace(/\s+/g, '')}`} target="_blank" className={styles.waLink}>
                          <MessageSquare size={11} /> Chat
                        </a>

                        {isPending && (
                          <div style={{ display: 'flex', gap: '4px', marginTop: '6px' }}>
                            <button onClick={() => updateStatus(match.id, 'confirmed')} style={{ background: '#059669', color: '#FFF', border: 'none', borderRadius: '4px', padding: '2px 6px', cursor: 'pointer' }}><Check size={12} /></button>
                            <button onClick={() => updateStatus(match.id, 'cancelled')} style={{ background: '#DC2626', color: '#FFF', border: 'none', borderRadius: '4px', padding: '2px 6px', cursor: 'pointer' }}><X size={12} /></button>
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <div key={timeSlot} className={styles.hourNode}>
                      <span>{timeSlot}</span>
                      <span style={{ opacity: 0.5 }}>Open Slot</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* VIEW PANEL 2: Clean CRM Client Directory */}
      {currentTab === 'clients' && (
        <div className={styles.tableCard}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Client Name</th>
                <th>Phone Core Identifier</th>
                <th>Last Service Tracked</th>
                <th>Action Interface</th>
              </tr>
            </thead>
            <tbody>
              {clientDirectory.map((client) => (
                <tr key={client.id}>
                  <td style={{ fontWeight: 500 }}>{client.client_name}</td>
                  <td>{client.client_phone}</td>
                  <td>{client.services?.name}</td>
                  <td>
                    <a href={`https://wa.me/${client.client_phone.replace(/\s+/g, '')}`} target="_blank" className={styles.waLink} style={{ fontSize: '0.85rem' }}>
                      <MessageSquare size={14} /> Message Client
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* VIEW PANEL 3: WhatsApp Broadcast Automation Hub */}
      {currentTab === 'broadcast' && (
        <div className={styles.broadcastBox}>
          <h3>Automated WhatsApp Blast Room</h3>
          <p style={{ color: '#8C8273', fontSize: '0.85rem', marginTop: '4px' }}>
            Compiling message triggers to forward instantly across your entire client base list.
          </p>
          <textarea 
            className={styles.textarea}
            placeholder="15% off sur les ongles !! Reservez vos rendez-vous dès maintenant. Cliquez sur le lien pour réserver votre créneau : [insérer le lien de réservation]"
            value={broadcastMessage}
            onChange={(e) => setBroadcastMessage(e.target.value)}
          />
          <button onClick={triggerBroadcastQueue} className={styles.broadcastBtn}>
            Launch Broadcast Sequence ({clientDirectory.length} Recipient(s))
          </button>
        </div>
      )}
    </div>
  );
}