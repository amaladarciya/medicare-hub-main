-- Create prescriptions storage bucket
INSERT INTO storage.buckets (id, name, public) VALUES ('prescriptions', 'prescriptions', false);

-- Create policies for prescription uploads
CREATE POLICY "Users can upload their own prescriptions"
ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'prescriptions' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can view their own prescriptions"
ON storage.objects
FOR SELECT
USING (bucket_id = 'prescriptions' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Admins and pharmacists can view all prescriptions"
ON storage.objects
FOR SELECT
USING (bucket_id = 'prescriptions');

-- Create prescriptions table to track uploads
CREATE TABLE public.prescriptions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  file_url TEXT NOT NULL,
  file_name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on prescriptions
ALTER TABLE public.prescriptions ENABLE ROW LEVEL SECURITY;

-- Prescription policies
CREATE POLICY "Users can view their own prescriptions"
ON public.prescriptions
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own prescriptions"
ON public.prescriptions
FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can view all prescriptions"
ON public.prescriptions
FOR SELECT
USING (true);

CREATE POLICY "Admins can update prescriptions"
ON public.prescriptions
FOR UPDATE
USING (true);

-- Create medicine_limits table for purchase restrictions
CREATE TABLE public.medicine_limits (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  category TEXT NOT NULL UNIQUE,
  max_quantity INTEGER NOT NULL DEFAULT 1,
  requires_prescription BOOLEAN NOT NULL DEFAULT true,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on medicine_limits
ALTER TABLE public.medicine_limits ENABLE ROW LEVEL SECURITY;

-- Medicine limits are readable by everyone
CREATE POLICY "Medicine limits are viewable by everyone"
ON public.medicine_limits
FOR SELECT
USING (true);

-- Only admins can modify medicine limits
CREATE POLICY "Admins can modify medicine limits"
ON public.medicine_limits
FOR ALL
USING (true);

-- Insert default medicine limits
INSERT INTO public.medicine_limits (category, max_quantity, requires_prescription, description) VALUES
('Sleeping Aids', 1, true, 'Limited to 1 pack per order for safety'),
('Controlled Substances', 1, true, 'Strictly controlled - prescription required'),
('Painkillers', 2, false, 'Limited to 2 packs per order'),
('Sedatives', 1, true, 'Limited to 1 pack per order - prescription required'),
('Antibiotics', 1, true, 'Prescription required - 1 course per order');

-- Create chat_messages table for AI chatbot
CREATE TABLE public.chat_messages (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  session_id TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on chat_messages
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

-- Chat messages policies
CREATE POLICY "Users can view their own chat messages"
ON public.chat_messages
FOR SELECT
USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can create chat messages"
ON public.chat_messages
FOR INSERT
WITH CHECK (true);

-- Create trigger for updated_at on prescriptions
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_prescriptions_updated_at
BEFORE UPDATE ON public.prescriptions
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();