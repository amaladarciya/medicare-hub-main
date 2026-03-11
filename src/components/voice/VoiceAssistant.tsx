import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Mic, MicOff, Volume2, Loader2, X } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface VoiceAssistantProps {
  onClose?: () => void;
}

export function VoiceAssistant({ onClose }: VoiceAssistantProps) {
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [conversationHistory, setConversationHistory] = useState<Array<{ role: string; text: string }>>([]);
  
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    // Initialize speech recognition
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const windowWithSpeech = window as any;
    const SpeechRecognitionAPI = windowWithSpeech.SpeechRecognition || windowWithSpeech.webkitSpeechRecognition;
    if (SpeechRecognitionAPI) {
      recognitionRef.current = new SpeechRecognitionAPI();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event) => {
        let finalTranscript = '';
        let interimTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }

        setTranscript(finalTranscript || interimTranscript);

        if (finalTranscript) {
          handleVoiceInput(finalTranscript);
        }
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        if (event.error === 'not-allowed') {
          toast.error('Microphone access denied. Please enable it in your browser settings.');
        }
      };

      recognitionRef.current.onend = () => {
        if (isListening) {
          recognitionRef.current?.start();
        }
      };
    }

    return () => {
      recognitionRef.current?.stop();
      window.speechSynthesis.cancel();
    };
  }, [isListening]);

  const handleVoiceInput = async (text: string) => {
    setIsListening(false);
    recognitionRef.current?.stop();
    setIsProcessing(true);

    setConversationHistory(prev => [...prev, { role: 'user', text }]);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/voice-assistant`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({ audio: text }),
        }
      );

      if (!response.ok) throw new Error('Voice processing failed');

      const data = await response.json();
      const assistantResponse = data.text || "I'm sorry, I couldn't process that.";

      setResponse(assistantResponse);
      setConversationHistory(prev => [...prev, { role: 'assistant', text: assistantResponse }]);

      // Speak the response
      speakText(assistantResponse);
    } catch (error) {
      console.error('Voice assistant error:', error);
      toast.error('Failed to process voice command');
      setResponse('Sorry, I encountered an error. Please try again.');
    } finally {
      setIsProcessing(false);
      setTranscript('');
    }
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1;
      utterance.pitch = 1;
      utterance.volume = 1;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      synthRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    }
  };

  const toggleListening = async () => {
    if (!recognitionRef.current) {
      toast.error('Speech recognition is not supported in your browser');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        await navigator.mediaDevices.getUserMedia({ audio: true });
        recognitionRef.current.start();
        setIsListening(true);
        setTranscript('');
        setResponse('');
      } catch (error) {
        toast.error('Please allow microphone access to use voice assistant');
      }
    }
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  return (
    <Card className="w-full max-w-md mx-auto shadow-elevated">
      <CardContent className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={cn(
              'h-12 w-12 rounded-full flex items-center justify-center transition-all',
              isListening ? 'bg-destructive animate-pulse' : 'pharmacy-gradient'
            )}>
              {isListening ? (
                <MicOff className="h-6 w-6 text-primary-foreground" />
              ) : (
                <Mic className="h-6 w-6 text-primary-foreground" />
              )}
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Voice Assistant</h3>
              <p className="text-xs text-muted-foreground">
                {isListening ? 'Listening...' : isProcessing ? 'Processing...' : isSpeaking ? 'Speaking...' : 'Tap to speak'}
              </p>
            </div>
          </div>
          {onClose && (
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Visual Feedback */}
        <div className="h-24 flex items-center justify-center">
          {isListening && (
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-1.5 bg-primary rounded-full animate-pulse"
                  style={{
                    height: `${Math.random() * 40 + 20}px`,
                    animationDelay: `${i * 0.1}s`,
                  }}
                />
              ))}
            </div>
          )}
          {isProcessing && (
            <Loader2 className="h-10 w-10 text-primary animate-spin" />
          )}
          {isSpeaking && (
            <div className="flex items-center gap-2">
              <Volume2 className="h-8 w-8 text-primary animate-pulse" />
            </div>
          )}
          {!isListening && !isProcessing && !isSpeaking && (
            <p className="text-sm text-muted-foreground text-center">
              Press the button and say something like:<br />
              "I want to order Paracetamol"
            </p>
          )}
        </div>

        {/* Transcript */}
        {transcript && (
          <div className="p-3 bg-muted rounded-lg">
            <p className="text-xs text-muted-foreground mb-1">You said:</p>
            <p className="text-sm text-foreground">{transcript}</p>
          </div>
        )}

        {/* Response */}
        {response && !transcript && (
          <div className="p-3 bg-accent/50 rounded-lg">
            <p className="text-xs text-muted-foreground mb-1">Assistant:</p>
            <p className="text-sm text-foreground">{response}</p>
          </div>
        )}

        {/* Controls */}
        <div className="flex gap-3">
          <Button
            onClick={toggleListening}
            className={cn(
              'flex-1 h-12',
              isListening && 'bg-destructive hover:bg-destructive/90'
            )}
            disabled={isProcessing}
          >
            {isListening ? (
              <>
                <MicOff className="h-5 w-5 mr-2" />
                Stop Listening
              </>
            ) : (
              <>
                <Mic className="h-5 w-5 mr-2" />
                Start Speaking
              </>
            )}
          </Button>
          {isSpeaking && (
            <Button variant="outline" onClick={stopSpeaking}>
              <Volume2 className="h-5 w-5" />
            </Button>
          )}
        </div>

        {/* Conversation History */}
        {conversationHistory.length > 0 && (
          <div className="space-y-2 max-h-40 overflow-y-auto">
            <p className="text-xs text-muted-foreground">Conversation:</p>
            {conversationHistory.slice(-4).map((item, index) => (
              <div
                key={index}
                className={cn(
                  'text-xs p-2 rounded',
                  item.role === 'user' ? 'bg-primary/10 text-foreground' : 'bg-muted text-muted-foreground'
                )}
              >
                <span className="font-medium">{item.role === 'user' ? 'You: ' : 'Assistant: '}</span>
                {item.text}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
