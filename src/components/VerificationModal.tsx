import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, FileText, Sparkles } from "lucide-react";

interface VerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const VerificationModal = ({ isOpen, onClose }: VerificationModalProps) => {
  const mockVerification = {
    fidelity: 96,
    realism: 94,
    matching: 92,
    privacy: 98,
    diversity: 91,
    rows: 5000,
    columns: 15,
    dataType: "Tabular - Customer Behavior",
    sourceOrigin: "GPT-4 + Synthetic Generator v3",
    generationTime: "45 minutes",
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            AI Verification Report
          </DialogTitle>
          <DialogDescription>
            LLM-powered quality assessment of the synthetic dataset
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Dataset Summary */}
          <div className="space-y-3">
            <h3 className="font-semibold flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              Dataset Summary
            </h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-muted-foreground mb-1">Type</p>
                <p className="font-medium">{mockVerification.dataType}</p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-muted-foreground mb-1">Size</p>
                <p className="font-medium">
                  {mockVerification.rows} rows × {mockVerification.columns} cols
                </p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-muted-foreground mb-1">Source Origin</p>
                <p className="font-medium text-xs">{mockVerification.sourceOrigin}</p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-muted-foreground mb-1">Generation Time</p>
                <p className="font-medium">{mockVerification.generationTime}</p>
              </div>
            </div>
          </div>

          {/* Verification Metrics */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              Verification Metrics
            </h3>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Data Fidelity</span>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {mockVerification.fidelity}%
                  </Badge>
                </div>
                <Progress value={mockVerification.fidelity} className="h-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  Measures how accurately the synthetic data preserves statistical properties
                </p>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Realism Score</span>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {mockVerification.realism}%
                  </Badge>
                </div>
                <Progress value={mockVerification.realism} className="h-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  Evaluates the naturalness and believability of generated data
                </p>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Request Matching</span>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {mockVerification.matching}%
                  </Badge>
                </div>
                <Progress value={mockVerification.matching} className="h-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  Alignment with buyer's original dataset specifications
                </p>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Privacy Preservation</span>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {mockVerification.privacy}%
                  </Badge>
                </div>
                <Progress value={mockVerification.privacy} className="h-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  Ensures no real data leakage and privacy compliance
                </p>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Data Diversity</span>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {mockVerification.diversity}%
                  </Badge>
                </div>
                <Progress value={mockVerification.diversity} className="h-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  Measures variety and distribution across data dimensions
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button variant="hero" className="flex-1">
              Purchase Dataset
            </Button>
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default VerificationModal;
