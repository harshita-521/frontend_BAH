import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Upload } from "lucide-react";
import { toast } from "sonner";

interface SellerSubmitModalProps {
  isOpen: boolean;
  onClose: () => void;
  prompt: any;
}

const SellerSubmitModal = ({ isOpen, onClose, prompt }: SellerSubmitModalProps) => {
  const handleSubmit = () => {
    toast.success("Dataset submitted successfully!");
    onClose();
  };

  if (!prompt) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Submit Dataset for: {prompt.title}</DialogTitle>
          <DialogDescription>
            Upload your synthetic dataset and provide details for verification
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Buyer Request Info */}
          <div className="p-4 bg-muted rounded-lg space-y-2">
            <h3 className="font-semibold text-sm">Buyer Requirements</h3>
            <p className="text-sm text-muted-foreground">{prompt.description}</p>
            <div className="flex gap-4 text-sm mt-2">
              <div>
                <span className="text-muted-foreground">Rows: </span>
                <span className="font-medium">{prompt.rows?.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Budget: </span>
                <span className="font-medium">{prompt.budget}</span>
              </div>
            </div>
          </div>

          {/* Submission Form */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="dataset-name">Dataset Name</Label>
              <Input id="dataset-name" placeholder="e.g., Premium Customer Behavior v2" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dataset-description">Description</Label>
              <Textarea
                id="dataset-description"
                placeholder="Describe your synthetic dataset methodology and key features..."
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="rows">Number of Rows</Label>
                <Input id="rows" type="number" placeholder={prompt.rows?.toString()} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Your Price (ETH)</Label>
                <Input id="price" type="number" step="0.01" placeholder="0.75" />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Upload Dataset File</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">
                  Click to upload or drag and drop
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  CSV, JSON, or Parquet (Max 100MB)
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button variant="hero" className="flex-1" onClick={handleSubmit}>
              Submit Dataset
            </Button>
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SellerSubmitModal;
