// components/BookingForm.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { supabase } from '@/lib/supabase';
import { CheckCircle2, Loader2 } from 'lucide-react';
import styles from '../app/page.module.css';

const bookingSchema = z.object({
  serviceId: z.string().uuid('Please choose a treatment'),
  clientName: z.string().min(3, 'Name must be at least 3 characters'),
  clientPhone: z.string().min(8, 'Provide a valid WhatsApp phone number'),
});

type BookingFormData = z.infer<typeof bookingSchema>;

// Your salon's fixed daily operating hours configuration
const SALON_WORKING_HOURS = ["09:00", "10:30", "12:00", "13:30", "15:00", "16:30", "18:00"];

interface Service { id: string; name: string; duration_minutes: number; price: number; }
interface CalendarDay { isoString: string; dayName: string; dayNumber: string; }

export default function BookingForm() {
  const [services, setServices] = useState<Service[]>([]);
  const [weekDays, setWeekDays] = useState<CalendarDay[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [reservedSlots, setReservedSlots] = useState<string[]>([]);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  });

  // 1. Calculate the rolling 7 days ahead on initial load
  useEffect(() => {
    const days: CalendarDay[] = [];
    const localeOptions: Intl.DateTimeFormatOptions = { weekday: 'short' };
    
    for (let i = 0; i < 7; i++) {
      const targetDate = new Date();
      targetDate.setDate(targetDate.getDate() + i);
      
      days.push({
        isoString: targetDate.toISOString().split('T')[0],
        dayName: targetDate.toLocaleDateString('en-US', localeOptions),
        dayNumber: targetDate.getDate().toString()
      });
    }
    setWeekDays(days);
    setSelectedDate(days[0].isoString); // Automatically select today's date first
  }, []);

  // 2. Query available services from your database
  useEffect(() => {
    async function fetchServices() {
      const { data } = await supabase.from('services').select('*').order('price', { ascending: true });
      if (data) setServices(data);
    }
    fetchServices();
  }, []);

  // 3. Monitor active date switches and filter out reserved time slots
  useEffect(() => {
    if (!selectedDate) return;

    async function fetchReservationsForDay() {
      const startIso = `${selectedDate}T00:00:00Z`;
      const endIso = `${selectedDate}T23:59:59Z`;

      const { data } = await supabase
        .from('bookings')
        .select('start_time')
        .gte('start_time', startIso)
        .lte('start_time', endIso)
        .not('status', 'eq', 'cancelled');

      if (data) {
        // Map strings down to HH:MM blocks
        const matchingHours = data.map(b => new Date(b.start_time).toISOString().substring(11, 16));
        setReservedSlots(matchingHours);
      }
    }

    setSelectedTimeSlot(''); // Clear selection on day shift
    fetchReservationsForDay();
  }, [selectedDate]);

  const onSubmit = async (formData: BookingFormData) => {
    if (!selectedTimeSlot) {
      alert("Please select a specific time slot timestamp block from the calendar matrix.");
      return;
    }
    setIsSubmitting(true);
    try {
      const chosenService = services.find(s => s.id === formData.serviceId);
      if (!chosenService) throw new Error("Service verification faulted.");

      const appointmentStart = new Date(`${selectedDate}T${selectedTimeSlot}:00Z`);
      const appointmentEnd = new Date(appointmentStart.getTime() + chosenService.duration_minutes * 60000);

      const { error } = await supabase.from('bookings').insert([{
        client_name: formData.clientName,
        client_phone: formData.clientPhone,
        service_id: formData.serviceId,
        start_time: appointmentStart.toISOString(),
        end_time: appointmentEnd.toISOString(),
        status: 'pending'
      }]);

      if (error) throw error;
      setSuccess(true);
    } catch (err) {
      alert("Database Submission Error: " + (err as Error).message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className={styles.successWrapper}>
        <CheckCircle2 size={48} style={{ color: '#059669', marginBottom: '16px' }} />
        <h3>Appointment Request Logged</h3>
        <p style={{ color: '#5C5549', fontSize: '0.9rem', marginTop: '8px' }}>
          We have registered your session request! We will evaluate scheduling and send a validation text to your WhatsApp shortly.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <form onSubmit={handleSubmit(onSubmit)}>
        
        {/* Treatment Dropdown selection */}
        <div className={styles.formGroup}>
          <label className={styles.label}>1. Select Desired Treatment</label>
          <select {...register('serviceId')} className={styles.select}>
            <option value="">Choose a treatment service...</option>
            {services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.name} ({service.duration_minutes}m — {service.price} DT)
              </option>
            ))}
          </select>
          {errors.serviceId && <p className={styles.errorText}>{errors.serviceId.message}</p>}
        </div>

        {/* 7-Day Rolling Visual Calendar Header Carousel Row */}
        <div className={styles.formGroup}>
          <label className={styles.label}>2. Select An Available Day</label>
          <div className={styles.calendarWeekRow}>
            {weekDays.map((day) => {
              const isSelected = selectedDate === day.isoString;
              return (
                <div 
                  key={day.isoString}
                  onClick={() => setSelectedDate(day.isoString)}
                  className={`${styles.dayCard} ${isSelected ? styles.activeDayCard : ''}`}
                >
                  <span className={styles.dayName}>{day.dayName}</span>
                  <span className={styles.dayNumber}>{day.dayNumber}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Working Hours Time Slot Selection Blocks Grid */}
        <div className={styles.formGroup}>
          <label className={styles.label}>3. Select Available Working Hour Slot</label>
          <div className={styles.slotsGrid}>
            {SALON_WORKING_HOURS.map((time) => {
              const isReserved = reservedSlots.includes(time);
              const isSelected = selectedTimeSlot === time;
              return (
                <button
                  key={time}
                  type="button"
                  disabled={isReserved}
                  onClick={() => setSelectedTimeSlot(time)}
                  className={`${styles.slotButton} ${isReserved ? styles.reserved : ''} ${isSelected ? styles.selectedSlot : ''}`}
                >
                  {time}
                </button>
              );
            })}
          </div>
        </div>

        <hr className={styles.divider} />

        {/* Contact Input Form Fields Block */}
        <div className={styles.formGroup}>
          <label className={styles.label}>4. Your Identity Details</label>
          <div className={styles.formGrid}>
            <div>
              <input type="text" placeholder="Full Name" {...register('clientName')} className={styles.input} />
              {errors.clientName && <p className={styles.errorText}>{errors.clientName.message}</p>}
            </div>
            <div>
              <input type="tel" placeholder="WhatsApp Phone" {...register('clientPhone')} className={styles.input} />
              {errors.clientPhone && <p className={styles.errorText}>{errors.clientPhone.message}</p>}
            </div>
          </div>
        </div>

        <button type="submit" disabled={isSubmitting} className={styles.submitBtn}>
          {isSubmitting ? <Loader2 style={{ animation: 'spin 1s linear infinite' }} size={16} /> : "Book Appointment Chair"}
        </button>
      </form>
    </div>
  );
}