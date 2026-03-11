import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { HelpCircle, Search, MessageCircle, Phone, Mail, FileText } from 'lucide-react';

const faqs = [
  {
    question: 'How do I place an order?',
    answer: 'Browse our medicines catalog, add items to your cart, and proceed to checkout. You can pay using various payment methods including credit cards and online banking.',
  },
  {
    question: 'Do I need a prescription for all medicines?',
    answer: 'Not all medicines require a prescription. Over-the-counter (OTC) medicines can be purchased directly. Prescription medicines are marked with "Rx Required" and will need a valid prescription upload.',
  },
  {
    question: 'How do I upload a prescription?',
    answer: 'Go to the Prescription Upload page, take a clear photo or scan of your prescription, and upload it. Our pharmacists will verify it before processing your order.',
  },
  {
    question: 'What is the delivery time?',
    answer: 'Standard delivery takes 2-3 business days. Express delivery options are available for urgent orders in select locations.',
  },
  {
    question: 'How can I track my order?',
    answer: 'Go to My Orders page to see the status of all your orders. You will also receive email notifications at each stage of your order.',
  },
  {
    question: 'What is your return policy?',
    answer: 'Due to the nature of pharmaceutical products, we have a strict return policy. Unopened products can be returned within 7 days. Prescription medicines cannot be returned once dispensed.',
  },
  {
    question: 'How do I report a low stock medicine?',
    answer: 'If you notice a medicine is out of stock, please contact our support team. We can notify you when it becomes available.',
  },
  {
    question: 'Can I set up automatic refills?',
    answer: 'Yes! For regular medications, you can set up automatic refills. Go to your order history, select the medicine, and click "Set Auto-Refill".',
  },
];

export default function Help() {
  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto animate-fade-in">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 rounded-2xl pharmacy-gradient flex items-center justify-center mx-auto mb-4 shadow-lg">
            <HelpCircle className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Help Center</h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Find answers to common questions or get in touch with our support team
          </p>
        </div>

        {/* Search */}
        <div className="relative max-w-xl mx-auto mb-12">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search for help..."
            className="pl-12 h-14 text-lg"
          />
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <div className="bg-card rounded-xl border shadow-card p-6 text-center hover:shadow-elevated transition-shadow cursor-pointer">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <MessageCircle className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-1">Live Chat</h3>
            <p className="text-sm text-muted-foreground">Chat with support</p>
          </div>
          <div className="bg-card rounded-xl border shadow-card p-6 text-center hover:shadow-elevated transition-shadow cursor-pointer">
            <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center mx-auto mb-3">
              <Phone className="w-6 h-6 text-success" />
            </div>
            <h3 className="font-semibold mb-1">Call Us</h3>
            <p className="text-sm text-muted-foreground">1-800-PHARMA</p>
          </div>
          <div className="bg-card rounded-xl border shadow-card p-6 text-center hover:shadow-elevated transition-shadow cursor-pointer">
            <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center mx-auto mb-3">
              <Mail className="w-6 h-6 text-warning" />
            </div>
            <h3 className="font-semibold mb-1">Email</h3>
            <p className="text-sm text-muted-foreground">support@pharmacare.com</p>
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-card rounded-xl border shadow-card p-6">
          <div className="flex items-center gap-3 mb-6">
            <FileText className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-semibold">Frequently Asked Questions</h2>
          </div>
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-4">
                <AccordionTrigger className="text-left font-medium hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Still need help */}
        <div className="mt-8 text-center p-8 bg-muted/50 rounded-xl">
          <h3 className="text-xl font-semibold mb-2">Still need help?</h3>
          <p className="text-muted-foreground mb-4">
            Our support team is available 24/7 to assist you
          </p>
          <Button variant="pharmacy">Contact Support</Button>
        </div>
      </div>
    </MainLayout>
  );
}
