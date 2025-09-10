import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';

interface ConsultationFormProps {
  onClose: () => void;
}

const ConsultationForm: React.FC<ConsultationFormProps> = ({ onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleWhatsAppSubmit = () => {
    const phoneNumber = '+971-557115393'; // Replace with your WhatsApp number
    const prefilledMessage = `Hello, I'd like to book a consultation.\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(prefilledMessage)}`;
    window.open(whatsappUrl, '_blank');
    onClose(); // Close the dialog after opening WhatsApp
  };

  return (
    <div className="p-4">
      <DialogHeader>
        <DialogTitle>Book a Consultation</DialogTitle>
        <DialogDescription>
          Fill out the form below and we'll get back to you shortly via WhatsApp.
        </DialogDescription>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        <Input
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="col-span-4"
        />
        <Input
          placeholder="Your Phone Number (e.g., +971501234567)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="col-span-4"
        />
        <Textarea
          placeholder="Briefly describe your inquiry"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="col-span-4"
        />
      </div>
      <DialogFooter>
        <Button type="submit" onClick={handleWhatsAppSubmit}>
          Send via WhatsApp
        </Button>
      </DialogFooter>
    </div>
  );
};

export default ConsultationForm;
