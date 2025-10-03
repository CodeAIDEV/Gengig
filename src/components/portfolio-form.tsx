'use client';

import { useEffect, useState } from 'react';
import { useForm, type FieldName } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, LoaderCircle, UploadCloud, User } from 'lucide-react';
import Image from 'next/image';

import { createPortfolioAction } from '@/app/actions';
import { portfolioSchema, type PortfolioFormValues } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Logo } from './icons';

type PortfolioContent = {
  text: string;
  photoUri: string;
};

type PortfolioFormProps = {
  setPortfolioContent: (content: PortfolioContent) => void;
};

type Step = {
  id: number;
  title: string;
  fields: FieldName<PortfolioFormValues>[];
};

const steps: Step[] = [
  { id: 1, title: 'Your Name', fields: ['fullName'] },
  { id: 2, title: 'Freelancing Status', fields: ['isLegalToFreelance'] },
  { id: 3, title: 'Your Age', fields: ['age'] },
  { id: 4, title: 'Your Expertise', fields: ['skills', 'yearsOfExperience', 'skillLevel'] },
  { id: 5, title: 'Profile Picture', fields: ['photo'] },
];

export function PortfolioForm({ setPortfolioContent }: PortfolioFormProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<PortfolioFormValues>({
    resolver: zodResolver(portfolioSchema),
    mode: 'onChange',
    defaultValues: {
      fullName: '',
      isLegalToFreelance: undefined,
      age: '',
      skills: '',
      yearsOfExperience: '',
      skillLevel: undefined,
      photo: undefined,
    },
  });

  const { trigger, handleSubmit, watch } = form;
  const watchedPhoto = watch('photo');

  useEffect(() => {
    let newUrl: string | null = null;
    if (watchedPhoto && watchedPhoto.length > 0) {
      const file = watchedPhoto[0];
      if (file instanceof File) {
        newUrl = URL.createObjectURL(file);
        setPhotoPreview(newUrl);
      }
    } else {
      setPhotoPreview(null);
    }
  
    return () => {
      if (newUrl) {
        URL.revokeObjectURL(newUrl);
      }
    };
  }, [watchedPhoto]);


  const handleNext = async () => {
    const fields = steps[currentStep].fields;
    const output = await trigger(fields, { shouldFocus: true });
    if (!output) return;

    if (currentStep < steps.length - 1) {
      setCurrentStep(step => step + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(step => step - 1);
    }
  };

  const processForm = async (values: PortfolioFormValues) => {
    setIsSubmitting(true);
    const file = values.photo[0];
    const reader = new FileReader();

    reader.onload = async (e) => {
      const photoDataUri = e.target?.result as string;
      if (photoDataUri) {
        const result = await createPortfolioAction({
          ...values,
          age: Number(values.age),
          yearsOfExperience: Number(values.yearsOfExperience),
          isLegalToFreelance: values.isLegalToFreelance === 'yes',
          photoDataUri,
        });

        if (result.success && result.data) {
          setPortfolioContent({ text: result.data, photoUri: photoDataUri });
        } else {
          toast({
            title: 'Generation Failed',
            description: result.error || 'Could not generate the proposal. Please try again.',
            variant: 'destructive',
          });
        }
      }
       setIsSubmitting(false);
    };

    reader.onerror = () => {
        toast({
            title: 'File Error',
            description: 'Could not read the image file. Please try another one.',
            variant: 'destructive',
          });
      setIsSubmitting(false);
    };

    reader.readAsDataURL(file);
  };

  return (
    <Card className="w-full max-w-2xl bg-card/80 backdrop-blur-sm shadow-2xl">
      <CardHeader>
        <div className="flex items-center justify-center gap-3 mb-2">
            <Logo className="h-10 w-10 text-primary" />
            <h1 className="font-headline text-4xl font-bold text-foreground">
                GenGig
            </h1>
        </div>
        <CardTitle className="text-center">{steps[currentStep].title}</CardTitle>
        <CardDescription className="text-center">Create a professional proposal in minutes.</CardDescription>
        <Progress value={(currentStep / (steps.length - 1)) * 100} className="w-full mt-4" />
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(processForm)}>
          <Form {...form}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {currentStep === 0 && (
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. Jane Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
                {currentStep === 1 && (
                  <FormField
                    control={form.control}
                    name="isLegalToFreelance"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel>Is it legal to freelance in your country?</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex flex-col space-y-1"
                          >
                            <FormItem className="flex items-center space-x-3 space-y-0">
                              <FormControl>
                                <RadioGroupItem value="yes" />
                              </FormControl>
                              <FormLabel className="font-normal">Yes</FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-3 space-y-0">
                              <FormControl>
                                <RadioGroupItem value="no" />
                              </FormControl>
                              <FormLabel className="font-normal">No</FormLabel>
                            </FormItem>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
                {currentStep === 2 && (
                  <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Age</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="e.g. 25" {...field} value={field.value || ''} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
                {currentStep === 3 && (
                    <div className="space-y-4">
                        <FormField
                            control={form.control}
                            name="skills"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Your Skills</FormLabel>
                                <FormControl>
                                <Textarea placeholder="e.g. UI/UX Design, React, Project Management" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <div className="flex flex-col sm:flex-row gap-4">
                            <FormField
                                control={form.control}
                                name="yearsOfExperience"
                                render={({ field }) => (
                                <FormItem className="flex-1">
                                    <FormLabel>Years of Experience</FormLabel>
                                    <FormControl>
                                    <Input type="number" placeholder="e.g. 5" {...field} value={field.value || ''} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="skillLevel"
                                render={({ field }) => (
                                <FormItem className="flex-1">
                                    <FormLabel>Skill Level</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                        <SelectValue placeholder="Select your level" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="beginner">Beginner</SelectItem>
                                        <SelectItem value="intermediate">Intermediate</SelectItem>
                                        <SelectItem value="expert">Expert</SelectItem>
                                    </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                        </div>
                    </div>
                )}
                {currentStep === 4 && (
                   <FormField
                    control={form.control}
                    name="photo"
                    render={({ field: { onChange, value, ...rest } }) => (
                        <FormItem>
                        <FormLabel>Profile Picture</FormLabel>
                        <FormControl>
                            <div className="flex items-center justify-center gap-4">
                                <Avatar className="h-24 w-24">
                                    <AvatarImage src={photoPreview || undefined} alt="Profile picture preview" />
                                    <AvatarFallback>
                                        <User className="h-10 w-10 text-muted-foreground" />
                                    </AvatarFallback>
                                </Avatar>
                                <label className="h-24 w-24 aspect-square flex flex-col items-center justify-center border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-muted transition-colors">
                                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                        <UploadCloud className="w-8 h-8 mb-2 text-muted-foreground" />
                                        <p className="mb-2 text-sm text-center text-muted-foreground">
                                            <span className="font-semibold">Click to upload</span>
                                        </p>
                                    </div>
                                    <Input 
                                        type="file" 
                                        className="hidden" 
                                        accept="image/png, image/jpeg, image/webp"
                                        onChange={(e) => onChange(e.target.files)}
                                        {...rest}
                                    />
                                </label>
                            </div>
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                )}
              </motion.div>
            </AnimatePresence>
          </Form>
        </form>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button type="button" variant="ghost" onClick={handlePrev} disabled={currentStep === 0 || isSubmitting}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        {currentStep < steps.length - 1 ? (
          <Button type="button" onClick={handleNext} disabled={isSubmitting}>
            Next
          </Button>
        ) : (
          <Button type="submit" onClick={handleSubmit(processForm)} disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              'Create Proposal'
            )}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
