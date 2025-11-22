import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Calendar } from '@/components/ui/calendar';
import { useToast } from '@/hooks/use-toast';
import { CalendarIcon, X } from 'lucide-react';
import { format } from 'date-fns';

const techOptions = [
  "React", "Java", "Python", "Node.js", "AWS", "DevOps", "AI/ML", "Angular", "Vue", "C++", "Go", "Ruby", "PHP", "Swift", "Kotlin", "Docker", "Kubernetes", "MongoDB", "PostgreSQL", "MySQL", "Firebase", "GraphQL", "REST API", "Microservices"
];

interface PostProblemFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const PostProblemForm: React.FC<PostProblemFormProps> = ({ isOpen, onClose }) => {
  const { toast } = useToast();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [techStack, setTechStack] = useState<string[]>([]);
  const [budget, setBudget] = useState('');
  const [deadline, setDeadline] = useState<Date>();
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [openTech, setOpenTech] = useState(false);
  const [openCalendar, setOpenCalendar] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };


  const removeFile = (index: number) => {

    setFiles(files.filter((file: File, i: number) => i !== index));

  };


  const validate = () => {
    const newErrors: {[key: string]: string} = {};
    if (!title.trim()) newErrors.title = 'Title is required';
    if (description.length < 300) newErrors.description = 'Description must be at least 300 characters';
    if (techStack.length === 0) newErrors.techStack = 'Select at least one technology';
    if (!budget || parseFloat(budget) <= 0) newErrors.budget = 'Budget must be a positive number';
    if (!deadline || deadline <= new Date()) newErrors.deadline = 'Deadline must be in the future';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      // Simulate submit
      toast({
        title: "Success",
        description: "Problem posted successfully!",
      });
      onClose();
      // Reset form
      setTitle('');
      setDescription('');
      setTechStack([]);
      setBudget('');
      setDeadline(undefined);
      setFiles([]);
      setErrors({});
    }
  };

  const isFormValid = Object.keys(errors).length === 0 && title && description.length >= 300 && techStack.length > 0 && budget && parseFloat(budget) > 0 && deadline && deadline > new Date();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto transition-all duration-300 ease-in-out">
        <DialogHeader>
          <DialogTitle>Post a Problem</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="title">Problem Title *</Label>
            <Input id="title" value={title} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)} placeholder="Enter a concise problem title" />
            {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
          </div>

          <div>
            <Label htmlFor="description">Problem Description *</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setDescription(e.target.value)}
              placeholder="Describe your problem in detail. Include requirements, constraints, and any specific technologies or outcomes expected..."
              rows={6}
              className="resize-none"
            />
            <p className={`text-sm mt-1 ${description.length < 300 ? 'text-red-500' : 'text-green-500'}`}>
              {description.length}/300 characters (minimum required)
            </p>
            {errors.description && <p className="text-red-500 text-sm">{errors.description}</p>}
          </div>

          <div>
            <Label>Technology Stack *</Label>
            <Popover open={openTech} onOpenChange={setOpenTech}>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full justify-start text-left">
                  {techStack.length > 0 ? `${techStack.length} selected` : 'Select technologies...'}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-full p-0" align="start">
                <Command>
                  <CommandInput placeholder="Search technologies..." />
                  <CommandList>
                    <CommandEmpty>No technologies found.</CommandEmpty>
                    <CommandGroup className="max-h-64">
                      {techOptions.map((tech: string) => (
                        <CommandItem
                          key={tech}
                          onSelect={() => {
                            setTechStack((prev: string[]) =>
                              prev.includes(tech)
                                ? prev.filter((t: string) => t !== tech)
                                : [...prev, tech]
                            );
                          }}
                          className="cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={techStack.includes(tech)}
                            readOnly
                            className="mr-2"
                          />
                          {tech}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
            {techStack.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {techStack.map((tech: string) => (
                  <span key={tech} className="bg-primary/10 text-primary px-2 py-1 rounded text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            )}
            {errors.techStack && <p className="text-red-500 text-sm mt-1">{errors.techStack}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="budget">Budget ($) *</Label>
              <Input
                id="budget"
                type="number"
                value={budget}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setBudget(e.target.value)}
                placeholder="1000"
                min="0"
                step="0.01"
              />
              {errors.budget && <p className="text-red-500 text-sm mt-1">{errors.budget}</p>}
            </div>

            <div>
              <Label>Deadline *</Label>
              <Popover open={openCalendar} onOpenChange={setOpenCalendar}>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start text-left">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {deadline ? format(deadline, 'PPP') : 'Pick a date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={deadline}
                    onSelect={(date: Date | undefined) => {
                      setDeadline(date);
                      setOpenCalendar(false);
                    }}
                    disabled={(date) => date < new Date()}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              {errors.deadline && <p className="text-red-500 text-sm mt-1">{errors.deadline}</p>}
            </div>
          </div>

          <div>
            <Label htmlFor="files">File Upload (Optional)</Label>
            <Input
              id="files"
              type="file"
              multiple
              onChange={handleFileChange}
              accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png,.zip"
            />
            <p className="text-sm text-muted-foreground mt-1">
              Supported formats: PDF, DOC, DOCX, TXT, JPG, PNG, ZIP. Maximum 10MB per file.
            </p>
            {files.length > 0 && (
              <div className="mt-2 space-y-2">
                <p className="text-sm font-medium">Selected files:</p>
                {files.map((file, index) => (
                  <div key={index} className="flex items-center justify-between bg-muted p-2 rounded-md">
                    <span className="text-sm truncate">{file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFile(index)}
                      className="h-6 w-6 p-0"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" disabled={!isFormValid} className="flex-1">
              Submit Problem
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default PostProblemForm;
