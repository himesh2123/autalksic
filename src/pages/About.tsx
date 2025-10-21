import { Brain, Heart, Users, Shield } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Autalksic
            </span>
          </h1>
          <p className="text-xl text-muted-foreground">
            AI for Early Understanding
          </p>
        </div>

        <div className="space-y-12">
          {/* Mission */}
          <div className="bg-card rounded-3xl p-8 md:p-10 shadow-card animate-slide-up">
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              Autalksic leverages advanced artificial intelligence to provide early screening 
              for Autism Spectrum Disorder (ASD). Our mission is to make preliminary ASD 
              assessment more accessible, enabling families to seek professional help earlier 
              in the developmental journey.
            </p>
          </div>

          {/* How It Works */}
          <div className="bg-card rounded-3xl p-8 md:p-10 shadow-card animate-slide-up">
            <h2 className="text-2xl font-bold mb-6">How It Works</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">1</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Upload a Photo</h3>
                  <p className="text-muted-foreground">
                    Upload a clear photo of the individual for analysis.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary to-secondary/70 flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">2</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">AI Analysis</h3>
                  <p className="text-muted-foreground">
                    Our trained neural network analyzes facial features and patterns.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-success to-success/70 flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">3</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Get Results</h3>
                  <p className="text-muted-foreground">
                    Receive a likelihood estimate with guidance on next steps.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card rounded-3xl p-6 shadow-card">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Evidence-Based</h3>
              <p className="text-sm text-muted-foreground">
                Built on peer-reviewed research and validated datasets.
              </p>
            </div>
            
            <div className="bg-card rounded-3xl p-6 shadow-card">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-success to-success/70 flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Compassionate</h3>
              <p className="text-sm text-muted-foreground">
                Designed with empathy for families navigating ASD concerns.
              </p>
            </div>
            
            <div className="bg-card rounded-3xl p-6 shadow-card">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-warning to-warning/70 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Accessible</h3>
              <p className="text-sm text-muted-foreground">
                Making early screening available to more families worldwide.
              </p>
            </div>
            
            <div className="bg-card rounded-3xl p-6 shadow-card">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-danger to-danger/70 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Private & Secure</h3>
              <p className="text-sm text-muted-foreground">
                Your data is protected with industry-leading security.
              </p>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="bg-warning/10 border border-warning/30 rounded-3xl p-8">
            <h3 className="text-lg font-semibold mb-3 text-warning">
              Important Disclaimer
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Autalksic is a screening tool, not a diagnostic instrument. Results should 
              be discussed with qualified healthcare professionals. Only licensed medical 
              professionals can provide an official ASD diagnosis through comprehensive 
              clinical evaluation. This tool is designed to complement, not replace, 
              professional medical advice.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
