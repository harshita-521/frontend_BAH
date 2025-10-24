import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Clock, TrendingUp, FileText, Database, Calendar } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import VerificationModal from "@/components/VerificationModal";
import { toast } from "sonner";

const Marketplace = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handlePostRequest = () => {
    toast.success("Dataset request posted successfully!");
  };

  const mockBids = [
    {
      id: 1,
      seller: "DataGen Pro",
      matching: 96,
      price: "0.5 ETH",
      deliveryTime: "2 hours",
    },
    {
      id: 2,
      seller: "SynthAI Labs",
      matching: 92,
      price: "0.45 ETH",
      deliveryTime: "3 hours",
    },
    {
      id: 3,
      seller: "DataForge",
      matching: 88,
      price: "0.4 ETH",
      deliveryTime: "4 hours",
    },
  ];

  const mockRelatedDatasets = [
    {
      id: 1,
      title: "Premium Customer Behavior Dataset",
      seller: "DataGen Pro",
      uploadDate: "2 days ago",
      relevance: 94,
      rows: 8500,
      price: "0.6 ETH",
    },
    {
      id: 2,
      title: "E-commerce User Analytics v2",
      seller: "SynthAI Labs",
      uploadDate: "1 week ago",
      relevance: 88,
      rows: 12000,
      price: "0.55 ETH",
    },
    {
      id: 3,
      title: "Consumer Engagement Patterns",
      seller: "DataForge",
      uploadDate: "3 days ago",
      relevance: 85,
      rows: 6000,
      price: "0.4 ETH",
    },
  ];

  const mockTimedOutDatasets = [
    {
      id: 1,
      title: "Retail Purchase History Dataset",
      previousBuyer: "RetailTech Inc.",
      expiryDate: "5 days ago",
      relevance: 82,
      rows: 9500,
      price: "0.35 ETH",
    },
    {
      id: 2,
      title: "Shopping Cart Abandonment Data",
      previousBuyer: "E-Commerce Analytics",
      expiryDate: "2 weeks ago",
      relevance: 79,
      rows: 7500,
      price: "0.3 ETH",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-3">Data Marketplace</h1>
            <p className="text-muted-foreground">
              Post dataset requests and receive bids from verified sellers
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
            {/* Post Request */}
            <Card className="border-border shadow-md">
              <CardHeader>
                <CardTitle>Post Dataset Request</CardTitle>
                <CardDescription>Describe your dataset needs and set a timeout</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="request-title">Request Title</Label>
                  <Input id="request-title" placeholder="e.g., Customer behavior dataset" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="request-description">Description</Label>
                  <Textarea
                    id="request-description"
                    placeholder="Specify data characteristics, volume, format..."
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="timeout">Timeout (hours)</Label>
                  <Input id="timeout" type="number" placeholder="24" />
                </div>

                <Button className="w-full" variant="hero" onClick={handlePostRequest}>
                  Post Request
                </Button>
              </CardContent>
            </Card>

            {/* Request Stats */}
            <div className="space-y-6">
              <Card className="border-border shadow-md">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Active Requests</p>
                      <p className="text-2xl font-bold">24</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border shadow-md">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <TrendingUp className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Transactions</p>
                      <p className="text-2xl font-bold">1,247</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Active Bids */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <FileText className="h-5 w-5 text-primary" />
              <h2 className="text-2xl font-bold">Active Bids</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockBids.map((bid) => (
                <Card key={bid.id} className="border-border shadow-md hover:shadow-lg transition-all">
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-lg">{bid.seller}</h3>
                          <p className="text-sm text-muted-foreground">Verified Seller</p>
                        </div>
                        <Badge variant="secondary" className="bg-primary/10 text-primary">
                          {bid.matching}% Match
                        </Badge>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Price:</span>
                          <span className="font-medium">{bid.price}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Delivery:</span>
                          <span className="font-medium">{bid.deliveryTime}</span>
                        </div>
                      </div>

                      <Button
                        className="w-full"
                        variant="outline"
                        size="sm"
                        onClick={() => setIsModalOpen(true)}
                      >
                        Preview Dataset
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Related Datasets from Sellers */}
          <div className="mt-16">
            <div className="flex items-center gap-2 mb-6">
              <Database className="h-5 w-5 text-primary" />
              <h2 className="text-2xl font-bold">Related Datasets from Sellers</h2>
            </div>
            <p className="text-muted-foreground mb-6">
              Pre-existing datasets uploaded by sellers that match your prompt keywords
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockRelatedDatasets.map((dataset) => (
                <Card key={dataset.id} className="border-border shadow-md hover:shadow-lg transition-all">
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-base mb-1">{dataset.title}</h3>
                          <p className="text-sm text-muted-foreground">{dataset.seller}</p>
                        </div>
                        <Badge variant="secondary" className="bg-primary/10 text-primary shrink-0">
                          {dataset.relevance}% Match
                        </Badge>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Uploaded:</span>
                          <span className="font-medium">{dataset.uploadDate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Rows:</span>
                          <span className="font-medium">{dataset.rows.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Price:</span>
                          <span className="font-medium">{dataset.price}</span>
                        </div>
                      </div>

                      <Button
                        className="w-full"
                        variant="outline"
                        size="sm"
                        onClick={() => setIsModalOpen(true)}
                      >
                        View Dataset
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Timed-Out Related Datasets */}
          <div className="mt-16">
            <div className="flex items-center gap-2 mb-6">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <h2 className="text-2xl font-bold">Previously Timed-Out Datasets Related to Your Prompt</h2>
            </div>
            <p className="text-muted-foreground mb-6">
              Datasets from expired requests that still match your needs - available at reduced prices
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockTimedOutDatasets.map((dataset) => (
                <Card key={dataset.id} className="border-border shadow-md hover:shadow-lg transition-all">
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-base mb-1">{dataset.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            Previous buyer: {dataset.previousBuyer}
                          </p>
                        </div>
                        <Badge variant="secondary" className="bg-muted text-muted-foreground shrink-0">
                          {dataset.relevance}% Match
                        </Badge>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Expired:</span>
                          <span className="font-medium">{dataset.expiryDate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Rows:</span>
                          <span className="font-medium">{dataset.rows.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Price:</span>
                          <span className="font-medium text-primary">{dataset.price}</span>
                        </div>
                      </div>

                      <Button
                        className="w-full"
                        variant="outline"
                        size="sm"
                        onClick={() => setIsModalOpen(true)}
                      >
                        Preview Dataset
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <VerificationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      <Footer />
    </div>
  );
};

export default Marketplace;
