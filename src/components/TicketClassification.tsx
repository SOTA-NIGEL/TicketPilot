import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { 
  Cpu, 
  CheckCircle, 
  ArrowRight, 
  Users, 
  DollarSign, 
  HeadphonesIcon,
  ShoppingBag,
  Brain,
  Sparkles,
  Scale,
  Megaphone,
  Settings,
  Shield,
  Building,
  Lightbulb,
  Bug
} from 'lucide-react';

interface TicketData {
  title: string;
  description: string;
  priority: string;
  email: string;
  name: string;
}

interface ClassificationResult {
  department: string;
  confidence: number;
  reasoning: string;
  icon: React.ReactNode;
  color: string;
}

interface TicketClassificationProps {
  ticket: TicketData;
  onReset: () => void;
}

// Enhanced ML Classification simulation with multiple departments and better accuracy
const classifyTicket = (ticket: TicketData): Promise<ClassificationResult> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const text = `${ticket.title} ${ticket.description}`.toLowerCase();
      const priority = ticket.priority.toLowerCase();
      
      // Department keyword mappings with weights
      const departmentKeywords = {
        it: {
          primary: ['password', 'login', 'computer', 'network', 'software', 'server', 'database', 'system', 'hardware', 'internet', 'wifi', 'email', 'access', 'vpn', 'printer', 'application', 'bug', 'error', 'crash', 'install', 'update'],
          secondary: ['technical', 'device', 'laptop', 'desktop', 'mobile', 'app', 'website', 'reset', 'setup', 'configuration'],
          icon: <Cpu className="w-5 h-5" />,
          color: 'department-it'
        },
        security: {
          primary: ['security', 'breach', 'hack', 'virus', 'malware', 'phishing', 'suspicious', 'unauthorized', 'threat', 'vulnerability', 'firewall', 'antivirus', 'encryption'],
          secondary: ['safety', 'protection', 'secure', 'attack', 'incident', 'report'],
          icon: <Shield className="w-5 h-5" />,
          color: 'department-security'
        },
        finance: {
          primary: ['payroll', 'salary', 'invoice', 'payment', 'expense', 'budget', 'billing', 'refund', 'cost', 'price', 'fee', 'charge', 'accounting', 'financial', 'money', 'tax', 'reimbursement'],
          secondary: ['pay', 'cash', 'credit', 'debit', 'transaction', 'receipt', 'amount'],
          icon: <DollarSign className="w-5 h-5" />,
          color: 'department-finance'
        },
        hr: {
          primary: ['vacation', 'leave', 'employee', 'policy', 'benefits', 'hiring', 'recruitment', 'onboarding', 'training', 'performance', 'disciplinary', 'resignation', 'termination', 'workplace'],
          secondary: ['staff', 'team', 'manager', 'supervisor', 'colleague', 'work', 'job', 'career'],
          icon: <Users className="w-5 h-5" />,
          color: 'department-hr'
        },
        sales: {
          primary: ['order', 'purchase', 'product', 'sales', 'quote', 'pricing', 'customer', 'client', 'deal', 'contract', 'proposal', 'demo', 'trial', 'subscription', 'upgrade'],
          secondary: ['buy', 'sell', 'price', 'cost', 'service', 'solution', 'feature'],
          icon: <ShoppingBag className="w-5 h-5" />,
          color: 'department-sales'
        },
        legal: {
          primary: ['legal', 'contract', 'agreement', 'compliance', 'regulation', 'law', 'lawsuit', 'copyright', 'trademark', 'patent', 'license', 'terms', 'privacy', 'gdpr', 'dispute'],
          secondary: ['lawyer', 'attorney', 'court', 'sue', 'violation', 'rights'],
          icon: <Scale className="w-5 h-5" />,
          color: 'department-legal'
        },
        marketing: {
          primary: ['marketing', 'campaign', 'promotion', 'advertisement', 'branding', 'social media', 'content', 'seo', 'analytics', 'lead', 'conversion', 'website', 'blog', 'newsletter'],
          secondary: ['promote', 'advertise', 'brand', 'market', 'audience', 'engagement'],
          icon: <Megaphone className="w-5 h-5" />,
          color: 'department-marketing'
        },
        operations: {
          primary: ['operations', 'process', 'workflow', 'procedure', 'efficiency', 'optimization', 'logistics', 'supply chain', 'inventory', 'procurement', 'vendor', 'supplier'],
          secondary: ['operational', 'manage', 'coordinate', 'organize', 'streamline'],
          icon: <Settings className="w-5 h-5" />,
          color: 'department-operations'
        },
        facilities: {
          primary: ['facilities', 'building', 'office', 'maintenance', 'repair', 'cleaning', 'hvac', 'lighting', 'parking', 'security badge', 'access card', 'room booking', 'equipment'],
          secondary: ['facility', 'space', 'room', 'desk', 'chair', 'temperature', 'broken'],
          icon: <Building className="w-5 h-5" />,
          color: 'department-facilities'
        },
        product: {
          primary: ['product', 'feature', 'development', 'roadmap', 'requirements', 'specification', 'enhancement', 'improvement', 'functionality', 'user experience', 'design'],
          secondary: ['develop', 'build', 'create', 'improve', 'enhance', 'suggest'],
          icon: <Lightbulb className="w-5 h-5" />,
          color: 'department-product'
        },
        qa: {
          primary: ['quality', 'testing', 'qa', 'bug', 'defect', 'issue', 'problem', 'error', 'glitch', 'malfunction', 'not working', 'broken', 'fail'],
          secondary: ['test', 'check', 'verify', 'validate', 'review'],
          icon: <Bug className="w-5 h-5" />,
          color: 'department-qa'
        },
        support: {
          primary: ['help', 'support', 'assistance', 'question', 'how to', 'guide', 'tutorial', 'documentation'],
          secondary: ['need help', 'confused', 'unclear', 'explain', 'show'],
          icon: <HeadphonesIcon className="w-5 h-5" />,
          color: 'department-support'
        }
      };

      // Calculate scores for each department
      const scores: Record<string, number> = {};
      
      Object.entries(departmentKeywords).forEach(([dept, keywords]) => {
        let score = 0;
        
        // Primary keywords (higher weight)
        keywords.primary.forEach(keyword => {
          if (text.includes(keyword)) {
            score += 10;
          }
        });
        
        // Secondary keywords (lower weight)
        keywords.secondary.forEach(keyword => {
          if (text.includes(keyword)) {
            score += 5;
          }
        });
        
        // Priority adjustment
        if (priority === 'high' && ['security', 'it', 'qa'].includes(dept)) {
          score += 3;
        }
        
        scores[dept] = score;
      });

      // Find the department with highest score
      const bestMatch = Object.entries(scores).reduce((a, b) => scores[a[0]] > scores[b[0]] ? a : b);
      const [department, score] = bestMatch;
      
      // If no good match found, default to support
      const finalDepartment = score < 5 ? 'support' : department;
      const deptConfig = departmentKeywords[finalDepartment as keyof typeof departmentKeywords];
      
      // Calculate confidence based on score and add some realistic variation
      let confidence = Math.min(95, Math.max(75, 75 + (score * 2)));
      confidence += Math.floor(Math.random() * 6) - 3; // Add ±3 variation
      confidence = Math.max(75, Math.min(95, confidence));

      // Generate reasoning
      let reasoning = '';
      if (finalDepartment === 'support') {
        reasoning = 'General support inquiry - no specific department keywords detected';
      } else {
        const matchedKeywords = [];
        deptConfig.primary.forEach(keyword => {
          if (text.includes(keyword)) matchedKeywords.push(keyword);
        });
        deptConfig.secondary.forEach(keyword => {
          if (text.includes(keyword) && matchedKeywords.length < 3) matchedKeywords.push(keyword);
        });
        
        reasoning = `${finalDepartment.toUpperCase()} department keywords detected: "${matchedKeywords.slice(0, 3).join('", "')}"${matchedKeywords.length > 3 ? ' and others' : ''}`;
      }

      resolve({
        department: finalDepartment.charAt(0).toUpperCase() + finalDepartment.slice(1),
        confidence,
        reasoning,
        icon: deptConfig.icon,
        color: deptConfig.color
      });
    }, 2500);
  });
};

export function TicketClassification({ ticket, onReset }: TicketClassificationProps) {
  const [classification, setClassification] = useState<ClassificationResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate ML processing with progress updates
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    classifyTicket(ticket).then(result => {
      setClassification(result);
      setIsProcessing(false);
      setProgress(100);
    });

    return () => clearInterval(progressInterval);
  }, [ticket]);

  if (isProcessing) {
    return (
      <Card className="bg-gradient-card shadow-medium border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-6 h-6 text-primary animate-pulse" />
            AI Classification in Progress
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center space-y-4">
            <div className="relative w-20 h-20 mx-auto">
              <div className="absolute inset-0 border-4 border-primary/20 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              <Sparkles className="absolute inset-0 m-auto w-8 h-8 text-primary animate-pulse" />
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Analyzing ticket content...</p>
              <Progress value={progress} className="w-full max-w-md mx-auto" />
              <p className="text-xs text-muted-foreground">{Math.round(progress)}% complete</p>
            </div>
          </div>
          
          <div className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              Processing natural language...
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
              Extracting key features...
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
              Classifying department match...
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!classification) return null;

  const getDepartmentDescription = (dept: string) => {
    switch (dept.toLowerCase()) {
      case 'it': return 'Information Technology - Technical support and system issues';
      case 'security': return 'Security Department - Cybersecurity threats and incidents';
      case 'hr': return 'Human Resources - Employee relations and policies';
      case 'finance': return 'Finance Department - Billing, payments, and financial matters';
      case 'sales': return 'Sales Team - Product inquiries and purchases';
      case 'legal': return 'Legal Department - Contracts, compliance, and legal matters';
      case 'marketing': return 'Marketing Team - Campaigns, branding, and promotional content';
      case 'operations': return 'Operations Team - Business processes and workflow optimization';
      case 'facilities': return 'Facilities Management - Building maintenance and office resources';
      case 'product': return 'Product Team - Feature requests and product development';
      case 'qa': return 'Quality Assurance - Bug reports and testing issues';
      case 'support': return 'General Support - Customer service and general inquiries';
      default: return 'Support team will handle your request';
    }
  };

  return (
    <Card className="bg-gradient-card shadow-medium border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle className="w-6 h-6 text-success" />
          Ticket Classified Successfully
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-center">
          <div className="flex items-center gap-4 p-6 bg-gradient-primary rounded-xl text-primary-foreground shadow-glow">
            {classification.icon}
            <ArrowRight className="w-5 h-5" />
            <div className="text-center">
              <h3 className="text-xl font-bold">{classification.department} Department</h3>
              <p className="text-sm opacity-90">{classification.confidence}% confidence</p>
            </div>
          </div>
        </div>

        <div className="text-center space-y-2">
          <p className="text-muted-foreground">
            {getDepartmentDescription(classification.department)}
          </p>
          <Badge variant="secondary" className="text-xs">
            Ticket ID: TK-{Date.now().toString().slice(-6)}
          </Badge>
        </div>

        <div className="bg-muted/50 rounded-lg p-4">
          <h4 className="font-semibold mb-2 flex items-center gap-2">
            <Brain className="w-4 h-4" />
            AI Reasoning
          </h4>
          <p className="text-sm text-muted-foreground">{classification.reasoning}</p>
        </div>

        <div className="pt-4 border-t">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              <p><strong>Estimated Response Time:</strong> 2-4 hours</p>
              <p><strong>Status:</strong> Pending Review</p>
            </div>
            <Button onClick={onReset} variant="outline">
              Submit Another Ticket
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}