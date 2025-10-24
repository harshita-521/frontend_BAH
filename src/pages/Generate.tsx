import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sparkles, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { toast } from "sonner";

const Generate = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setGenerated(true);
      toast.success("Dataset generated successfully!");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-3xl">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-3">Generate Synthetic Dataset</h1>
            <p className="text-muted-foreground">
              Specify your dataset requirements and let AI generate high-quality synthetic data instantly.
            </p>
          </div>

          <Card className="border-border shadow-md">
            <CardHeader>
              <CardTitle>Dataset Specifications</CardTitle>
              <CardDescription>Define the parameters for your synthetic dataset</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="dataset-type">Dataset Type</Label>
                <Select>
                  <SelectTrigger id="dataset-type">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tabular">Tabular Data</SelectItem>
                    <SelectItem value="text">Text Data</SelectItem>
                    <SelectItem value="timeseries">Time Series</SelectItem>
                    <SelectItem value="image">Image Metadata</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="size">Dataset Size</Label>
                <Input id="size" placeholder="e.g., 1000 rows" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the dataset characteristics, fields, and any specific requirements..."
                  rows={4}
                />
              </div>

              <Button
                className="w-full gap-2"
                variant="hero"
                size="lg"
                onClick={handleGenerate}
                disabled={isGenerating}
              >
                {isGenerating ? (
                  <>
                    <Sparkles className="h-4 w-4 animate-pulse" />
                    Generating Dataset...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Generate Instantly
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {generated && (
            <Card className="border-border shadow-md mt-6 border-primary/50">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-2">Dataset Generated Successfully</h3>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p>
                        <span className="font-medium text-foreground">Type:</span> Tabular Data
                      </p>
                      <p>
                        <span className="font-medium text-foreground">Rows:</span> 1,000
                      </p>
                      <p>
                        <span className="font-medium text-foreground">Columns:</span> 12
                      </p>
                      <p>
                        <span className="font-medium text-foreground">Verification Score:</span> 94.8%
                      </p>
                    </div>
                    <div className="mt-4 flex gap-3">
                      <Button size="sm" variant="default">
                        Download Dataset
                      </Button>
                      <Button size="sm" variant="outline">
                        View Sample
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Generate;
