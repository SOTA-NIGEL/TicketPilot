import { useState } from 'react';
import { TicketForm } from '@/components/TicketForm';
import { TicketClassification } from '@/components/TicketClassification';
import { Badge } from '@/components/ui/badge';
import { Users, Shield, DollarSign, ShoppingBag, HeadphonesIcon, Scale, Megaphone, Settings, Building, Lightbulb, Bug, Cpu
} from 'lucide-react';

interface TicketData {
  title: string;
  description: string;
  priority: string;
  email: string;
  name: string;
}

const Index = () => {
  const [submittedTicket, setSubmittedTicket] = useState<TicketData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleTicketSubmit = async (ticket: TicketData) => {
    setIsSubmitting(true);
    // Simulate submission processing
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSubmittedTicket(ticket);
    setIsSubmitting(false);
  };

  const handleReset = () => {
    setSubmittedTicket(null);
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-accent/10">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm shadow-soft">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div>
                <h1 className="text-2xl font-bold tracking-tight bg-clip-padding">Support Ticket System</h1>
                <p className="text-sm text-muted-foreground">Intelligent Support Ticket Assigner</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Hero Section */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold tracking-tight bg-gradient-hero bg-clip-text text-transparent">
              Smart Ticket Classification
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Submit your support request and our AI will automatically label and assign it to the right department for faster resolution
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="flex items-center gap-3 p-4 bg-card rounded-lg shadow-soft">
              
              <div>
                <h3 className="font-semibold">AI Classification</h3>
                <p className="text-sm text-muted-foreground">Machine learning algorithms analyze your request</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-card rounded-lg shadow-soft">
              <Users className="w-8 h-8 text-primary" />
              <div>
                <h3 className="font-semibold">Smart Routing</h3>
                <p className="text-sm text-muted-foreground">Automatic assignment to the right department</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-card rounded-lg shadow-soft">
              <Shield className="w-8 h-8 text-primary" />
              <div>
                <h3 className="font-semibold">Fast Resolution</h3>
                <p className="text-sm text-muted-foreground">Reduced response times with accurate routing</p>
              </div>
            </div>
          </div>

          {/* Main Form or Classification Result */}
          <div className="space-y-6">
            {submittedTicket ? (
              <TicketClassification ticket={submittedTicket} onReset={handleReset} />
            ) : (
              <TicketForm onSubmit={handleTicketSubmit} isSubmitting={isSubmitting} />
            )}
          </div>

          {/* Department Info */}
          <div className="mt-12">
            <h3 className="text-xl font-semibold text-center mb-6">Departments</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              <div className="text-center p-4 bg-card rounded-lg shadow-soft">
                <div className="w-12 h-12 bg-department-it/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Cpu className="w-6 h-6 text-department-it" />
                </div>
                <h4 className="font-semibold text-sm">IT Support</h4>
                <p className="text-xs text-muted-foreground">Technical Issues</p>
              </div>
              <div className="text-center p-4 bg-card rounded-lg shadow-soft">
                <div className="w-12 h-12 bg-department-security/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Shield className="w-6 h-6 text-department-security" />
                </div>
                <h4 className="font-semibold text-sm">Security</h4>
                <p className="text-xs text-muted-foreground">Cyber Security</p>
              </div>
              <div className="text-center p-4 bg-card rounded-lg shadow-soft">
                <div className="w-12 h-12 bg-department-hr/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Users className="w-6 h-6 text-department-hr" />
                </div>
                <h4 className="font-semibold text-sm">Human Resources</h4>
                <p className="text-xs text-muted-foreground">Employee Relations</p>
              </div>
              <div className="text-center p-4 bg-card rounded-lg shadow-soft">
                <div className="w-12 h-12 bg-department-finance/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <DollarSign className="w-6 h-6 text-department-finance" />
                </div>
                <h4 className="font-semibold text-sm">Finance</h4>
                <p className="text-xs text-muted-foreground">Billing & Payments</p>
              </div>
              <div className="text-center p-4 bg-card rounded-lg shadow-soft">
                <div className="w-12 h-12 bg-department-sales/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <ShoppingBag className="w-6 h-6 text-department-sales" />
                </div>
                <h4 className="font-semibold text-sm">Sales</h4>
                <p className="text-xs text-muted-foreground">Products & Orders</p>
              </div>
              <div className="text-center p-4 bg-card rounded-lg shadow-soft">
                <div className="w-12 h-12 bg-department-legal/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Scale className="w-6 h-6 text-department-legal" />
                </div>
                <h4 className="font-semibold text-sm">Legal</h4>
                <p className="text-xs text-muted-foreground">Compliance & Law</p>
              </div>
              <div className="text-center p-4 bg-card rounded-lg shadow-soft">
                <div className="w-12 h-12 bg-department-marketing/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Megaphone className="w-6 h-6 text-department-marketing" />
                </div>
                <h4 className="font-semibold text-sm">Marketing</h4>
                <p className="text-xs text-muted-foreground">Campaigns & Branding</p>
              </div>
              <div className="text-center p-4 bg-card rounded-lg shadow-soft">
                <div className="w-12 h-12 bg-department-operations/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Settings className="w-6 h-6 text-department-operations" />
                </div>
                <h4 className="font-semibold text-sm">Operations</h4>
                <p className="text-xs text-muted-foreground">Process & Workflow</p>
              </div>
              <div className="text-center p-4 bg-card rounded-lg shadow-soft">
                <div className="w-12 h-12 bg-department-facilities/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Building className="w-6 h-6 text-department-facilities" />
                </div>
                <h4 className="font-semibold text-sm">Facilities</h4>
                <p className="text-xs text-muted-foreground">Building & Maintenance</p>
              </div>
              <div className="text-center p-4 bg-card rounded-lg shadow-soft">
                <div className="w-12 h-12 bg-department-product/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Lightbulb className="w-6 h-6 text-department-product" />
                </div>
                <h4 className="font-semibold text-sm">Product</h4>
                <p className="text-xs text-muted-foreground">Development & Features</p>
              </div>
              <div className="text-center p-4 bg-card rounded-lg shadow-soft">
                <div className="w-12 h-12 bg-department-qa/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Bug className="w-6 h-6 text-department-qa" />
                </div>
                <h4 className="font-semibold text-sm">Quality Assurance</h4>
                <p className="text-xs text-muted-foreground">Testing & Bugs</p>
              </div>
              <div className="text-center p-4 bg-card rounded-lg shadow-soft">
                <div className="w-12 h-12 bg-department-support/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <HeadphonesIcon className="w-6 h-6 text-department-support" />
                </div>
                <h4 className="font-semibold text-sm">General Support</h4>
                <p className="text-xs text-muted-foreground">Customer Service</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;