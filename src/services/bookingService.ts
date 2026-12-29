
import { supabase } from '../lib/supabase';

export type Booking = {
  id: string;
  user_id: string;
  session_id: number;
  student_id: string;
  topic: string;
  checked_in: boolean;
  created_at: string;
};

export async function getMyBookings(): Promise<Booking[]> {
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;

  return (data ?? []) as Booking[];
}

export async function createBooking(
  sessionId: number,
  studentId: string,
  topic: string
): Promise<Booking> {
  const { data: authData, error: authError } =
    await supabase.auth.getUser();

  if (authError) throw authError;

  if (!authData.user) {
    throw new Error('Please sign in first.');
  }

  const { data, error } = await supabase
    .from('bookings')
    .insert({
      user_id: authData.user.id,
      session_id: sessionId,
      student_id: studentId,
      topic,
    })
    .select()
    .single();

  if (error) throw error;

  return data as Booking;
}

export async function cancelBooking(bookingId: string): Promise<void> {
  const { error } = await supabase
    .from('bookings')
    .delete()
    .eq('id', bookingId);

  if (error) throw error;
}

export async function checkInBooking(
  bookingId: string
): Promise<void> {
  const { error } = await supabase
    .from('bookings')
    .update({ checked_in: true })
    .eq('id', bookingId);

  if (error) throw error;
}
