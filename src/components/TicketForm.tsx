import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Clock, Zap } from 'lucide-react';

interface TicketData {
  title: string;
  description: string;
  priority: string;
  email: string;
  name: string;
}

interface TicketFormProps {
  onSubmit: (ticket: TicketData) => void;
  isSubmitting: boolean;
}

export function TicketForm({ onSubmit, isSubmitting }: TicketFormProps) {
  const [formData, setFormData] = useState<TicketData>({
    title: '',
    description: '',
    priority: 'medium',
    email: '',
    name: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title && formData.description && formData.email && formData.name) {
      onSubmit(formData);
    }
  };

  const handleInputChange = (field: keyof TicketData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return <Zap className="w-4 h-4" />;
      case 'medium': return <Clock className="w-4 h-4" />;
      case 'low': return <CheckCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-destructive text-destructive-foreground';
      case 'medium': return 'bg-warning text-warning-foreground';
      case 'low': return 'bg-success text-success-foreground';
      default: return 'bg-secondary text-secondary-foreground';
    }
  };

  return (
    <Card className="bg-gradient-card shadow-medium border-0">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold tracking-tight">Submit Support Ticket</CardTitle>
        <p className="text-muted-foreground">
          Describe your issue and our AI will automatically route it to the right department
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="transition-smooth focus:shadow-glow"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="transition-smooth focus:shadow-glow"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Ticket Subject</Label>
            <Input
              id="title"
              placeholder="Brief description of your issue"
              value={formData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              className="transition-smooth focus:shadow-glow"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Issue Description</Label>
            <Textarea
              id="description"
              placeholder="Please provide detailed information about your issue..."
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              className="min-h-[120px] transition-smooth focus:shadow-glow resize-none"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="priority">Priority Level</Label>
            <Select
              value={formData.priority}
              onValueChange={(value) => handleInputChange('priority', value)}
            >
              <SelectTrigger className="transition-smooth focus:shadow-glow">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success" />
                    Low Priority
                  </div>
                </SelectItem>
                <SelectItem value="medium">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-warning" />
                    Medium Priority
                  </div>
                </SelectItem>
                <SelectItem value="high">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-destructive" />
                    High Priority
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between pt-4">
            <Badge className={`${getPriorityColor(formData.priority)} flex items-center gap-1`}>
              {getPriorityIcon(formData.priority)}
              {formData.priority.charAt(0).toUpperCase() + formData.priority.slice(1)} Priority
            </Badge>
            
            <Button
              type="submit"
              disabled={isSubmitting || !formData.title || !formData.description || !formData.email || !formData.name}
              className="bg-gradient-primary hover:shadow-glow transition-all duration-300 px-8"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin mr-2" />
                  Processing...
                </>
              ) : (
                'Submit Ticket'
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}