import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Upload, FileImage, Check, AlertCircle, Loader2 } from 'lucide-react';

export default function UploadPrescription() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      // Validate file type
      const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
      if (!validTypes.includes(selectedFile.type)) {
        toast.error('Please upload a valid image (JPG, PNG, WebP) or PDF file');
        return;
      }
      // Validate file size (max 10MB)
      if (selectedFile.size > 10 * 1024 * 1024) {
        toast.error('File size must be less than 10MB');
        return;
      }
      setFile(selectedFile);
      // Create preview for images
      if (selectedFile.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => setPreview(e.target?.result as string);
        reader.readAsDataURL(selectedFile);
      } else {
        setPreview(null);
      }
    }
  };

  const handleUpload = async () => {
    if (!file || !user) {
      toast.error('Please select a file to upload');
      return;
    }

    setIsUploading(true);

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}/${Date.now()}.${fileExt}`;

      // Upload to storage
      const { error: uploadError } = await supabase.storage
        .from('prescriptions')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('prescriptions')
        .getPublicUrl(fileName);

      // Save prescription record
      const { error: dbError } = await supabase
        .from('prescriptions')
        .insert({
          user_id: user.id,
          file_url: urlData.publicUrl,
          file_name: file.name,
          notes: notes || null,
        });

      if (dbError) throw dbError;

      setUploadSuccess(true);
      toast.success('Prescription uploaded successfully! It will be reviewed shortly.');
      
      // Reset after delay
      setTimeout(() => {
        setFile(null);
        setPreview(null);
        setNotes('');
        setUploadSuccess(false);
      }, 3000);

    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to upload prescription. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <MainLayout>
      <div className="container mx-auto py-8 px-4 max-w-2xl">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileImage className="h-6 w-6 text-primary" />
              Upload Prescription
            </CardTitle>
            <CardDescription>
              Upload your prescription for verification. We accept images (JPG, PNG, WebP) and PDF files.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {uploadSuccess ? (
              <div className="flex flex-col items-center py-8 text-center">
                <div className="h-16 w-16 rounded-full bg-success/10 flex items-center justify-center mb-4">
                  <Check className="h-8 w-8 text-success" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">Upload Successful!</h3>
                <p className="text-muted-foreground mt-2">
                  Your prescription has been submitted for review.
                </p>
              </div>
            ) : (
              <>
                {/* Upload Area */}
                <div className="space-y-2">
                  <Label htmlFor="prescription">Prescription Image</Label>
                  <div
                    className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                      file ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                    }`}
                  >
                    {preview ? (
                      <div className="space-y-4">
                        <img
                          src={preview}
                          alt="Prescription preview"
                          className="max-h-48 mx-auto rounded-lg"
                        />
                        <p className="text-sm text-muted-foreground">{file?.name}</p>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setFile(null);
                            setPreview(null);
                          }}
                        >
                          Remove
                        </Button>
                      </div>
                    ) : file ? (
                      <div className="space-y-4">
                        <FileImage className="h-12 w-12 mx-auto text-primary" />
                        <p className="text-sm text-foreground">{file.name}</p>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setFile(null)}
                        >
                          Remove
                        </Button>
                      </div>
                    ) : (
                      <label htmlFor="prescription" className="cursor-pointer">
                        <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                        <p className="text-sm text-muted-foreground mb-2">
                          Click to upload or drag and drop
                        </p>
                        <p className="text-xs text-muted-foreground">
                          JPG, PNG, WebP or PDF (max 10MB)
                        </p>
                      </label>
                    )}
                    <Input
                      id="prescription"
                      type="file"
                      accept="image/jpeg,image/png,image/webp,application/pdf"
                      className="hidden"
                      onChange={handleFileChange}
                    />
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Any additional information about your prescription..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                  />
                </div>

                {/* Info Alert */}
                <div className="flex items-start gap-3 p-4 bg-accent/50 rounded-lg">
                  <AlertCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-foreground">Important</p>
                    <p className="text-muted-foreground mt-1">
                      Ensure your prescription is clearly visible and includes the doctor's signature.
                      Prescriptions are typically verified within 24 hours.
                    </p>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  className="w-full"
                  size="lg"
                  onClick={handleUpload}
                  disabled={!file || isUploading}
                >
                  {isUploading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Prescription
                    </>
                  )}
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
