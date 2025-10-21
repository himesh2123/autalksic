import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Brain, Heart, Shield } from "lucide-react";
import heroImage from "@/assets/hero-ai-brain.jpg";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 gradient-hero overflow-hidden">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Detect Early.{" "}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Care Better.
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Upload a photo and our AI will estimate ASD likelihood with
                compassion and accuracy.
              </p>
              <Link to="/upload">
                <Button
                  size="lg"
                  className="gradient-primary text-white font-semibold px-8 py-6 text-lg rounded-full shadow-soft hover:scale-105 transition-smooth group"
                >
                  Start Analysis
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-smooth" />
                </Button>
              </Link>
            </div>
            
            <div className="relative animate-slide-up">
              <div className="relative rounded-3xl overflow-hidden shadow-card">
                <img
                  src={heroImage}
                  alt="AI Neural Network Visualization"
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent rounded-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card rounded-3xl p-8 shadow-card hover:shadow-soft transition-smooth">
              <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mb-6">
                <Brain className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">AI-Powered Analysis</h3>
              <p className="text-muted-foreground leading-relaxed">
                Advanced machine learning algorithms trained on comprehensive datasets for accurate predictions.
              </p>
            </div>
            
            <div className="bg-card rounded-3xl p-8 shadow-card hover:shadow-soft transition-smooth">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-success to-success/70 flex items-center justify-center mb-6">
                <Heart className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Compassionate Care</h3>
              <p className="text-muted-foreground leading-relaxed">
                Results delivered with empathy and understanding, supporting families through the process.
              </p>
            </div>
            
            <div className="bg-card rounded-3xl p-8 shadow-card hover:shadow-soft transition-smooth">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-warning to-warning/70 flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Privacy First</h3>
              <p className="text-muted-foreground leading-relaxed">
                Your data is secure and confidential. We prioritize privacy and ethical AI practices.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
