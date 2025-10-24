import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Clock, TrendingUp, Package } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SellerSubmitModal from "@/components/SellerSubmitModal";

const Seller = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPrompt, setSelectedPrompt] = useState<any>(null);

  const handleSubmitDataset = (prompt: any) => {
    setSelectedPrompt(prompt);
    setIsModalOpen(true);
  };

  const mockPrompts = {
    active: [
      {
        id: 1,
        title: "Customer Behavior Dataset",
        description: "Need synthetic customer behavior data with purchase patterns, demographics, and engagement metrics.",
        deadline: "2 days",
        budget: "0.8 ETH",
        rows: 10000,
      },
      {
        id: 2,
        title: "Healthcare Patient Records",
        description: "Synthetic patient records with medical history, diagnoses, and treatment outcomes.",
        deadline: "5 days",
        budget: "1.2 ETH",
        rows: 5000,
      },
      {
        id: 3,
        title: "Financial Transaction Data",
        description: "Synthetic financial transaction dataset with fraud indicators and account patterns.",
        deadline: "3 days",
        budget: "1.5 ETH",
        rows: 20000,
      },
    ],
    timedOut: [
      {
        id: 4,
        title: "E-commerce Product Reviews",
        description: "Synthetic product reviews with sentiment, ratings, and user demographics.",
        expiredDate: "3 days ago",
        budget: "0.6 ETH",
        rows: 8000,
      },
      {
        id: 5,
        title: "IoT Sensor Data",
        description: "Synthetic IoT sensor readings for smart home devices with anomaly patterns.",
        expiredDate: "1 week ago",
        budget: "0.9 ETH",
        rows: 15000,
      },
    ],
    completed: [
      {
        id: 6,
        title: "Social Media Engagement",
        description: "Synthetic social media engagement data with likes, shares, and user interactions.",
        completedDate: "2 weeks ago",
        earnings: "0.7 ETH",
        rows: 12000,
      },
    ],
  };

  const stats = [
    { label: "Active Requests", value: "24", icon: Clock },
    { label: "Datasets Sold", value: "147", icon: TrendingUp },
    { label: "Total Earnings", value: "12.4 ETH", icon: Package },
  ];

  const renderPromptCard = (prompt: any, status: "active" | "timedOut" | "completed") => (
    <Card key={prompt.id} className="border-border shadow-md hover:shadow-lg transition-all">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg mb-2">{prompt.title}</CardTitle>
            <CardDescription>{prompt.description}</CardDescription>
          </div>
          {status === "active" && (
            <Badge variant="secondary" className="bg-primary/10 text-primary">
              Active
            </Badge>
          )}
          {status === "timedOut" && (
            <Badge variant="secondary" className="bg-muted text-muted-foreground">
              Expired
            </Badge>
          )}
          {status === "completed" && (
            <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
              Completed
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Rows Needed:</span>
            <span className="font-medium">{prompt.rows?.toLocaleString()}</span>
          </div>
          {status === "active" && (
            <>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Deadline:</span>
                <span className="font-medium">{prompt.deadline}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Budget:</span>
                <span className="font-medium">{prompt.budget}</span>
              </div>
              <Button
                className="w-full mt-2"
                variant="hero"
                size="sm"
                onClick={() => handleSubmitDataset(prompt)}
              >
                Submit Dataset
              </Button>
            </>
          )}
          {status === "timedOut" && (
            <>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Expired:</span>
                <span className="font-medium">{prompt.expiredDate}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Budget:</span>
                <span className="font-medium">{prompt.budget}</span>
              </div>
            </>
          )}
          {status === "completed" && (
            <>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Completed:</span>
                <span className="font-medium">{prompt.completedDate}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Earnings:</span>
                <span className="font-medium text-primary">{prompt.earnings}</span>
              </div>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-3">Seller Dashboard</h1>
            <p className="text-muted-foreground">
              View buyer prompts, submit datasets, and manage your sales
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {stats.map((stat) => (
              <Card key={stat.label} className="border-border shadow-md">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <stat.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Prompts Tabs */}
          <Tabs defaultValue="active" className="space-y-6">
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="timedOut">Timed Out</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
            </TabsList>

            <TabsContent value="active" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockPrompts.active.map((prompt) => renderPromptCard(prompt, "active"))}
              </div>
            </TabsContent>

            <TabsContent value="timedOut" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockPrompts.timedOut.map((prompt) => renderPromptCard(prompt, "timedOut"))}
              </div>
            </TabsContent>

            <TabsContent value="completed" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockPrompts.completed.map((prompt) => renderPromptCard(prompt, "completed"))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <SellerSubmitModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        prompt={selectedPrompt}
      />

      <Footer />
    </div>
  );
};

export default Seller;
