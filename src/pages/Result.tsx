import { useLocation, useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CircularProgress } from "@/components/CircularProgress";
import { Home, Upload, Info } from "lucide-react";
import { useEffect } from "react";

const Result = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { percentage, imageName } = location.state || {};

  useEffect(() => {
    if (percentage === undefined) {
      navigate("/upload");
    }
  }, [percentage, navigate]);

  const getLikelihoodText = () => {
    if (percentage <= 40) {
      return {
        level: "Low Likelihood",
        color: "text-success",
        description: "The analysis suggests a low likelihood of ASD traits. This is a positive indicator.",
      };
    }
    if (percentage <= 70) {
      return {
        level: "Moderate Likelihood",
        color: "text-warning",
        description: "The analysis shows moderate traits that may be associated with ASD. We recommend consulting with a healthcare professional for a comprehensive evaluation.",
      };
    }
    return {
      level: "Higher Likelihood",
      color: "text-danger",
      description: "The analysis indicates traits often associated with ASD. Please consult with a qualified healthcare professional for a thorough assessment.",
    };
  };

  const result = getLikelihoodText();

  if (percentage === undefined) return null;

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Analysis Result
          </h1>
          <p className="text-lg text-muted-foreground">
            {imageName && `Result for: ${imageName}`}
          </p>
        </div>

        <div className="bg-card rounded-3xl p-8 md:p-12 shadow-card animate-slide-up space-y-8">
          {/* Circular Progress */}
          <div className="flex justify-center">
            <CircularProgress percentage={percentage} />
          </div>

          {/* Result Text */}
          <div className="text-center space-y-4">
            <h2 className={`text-3xl font-bold ${result.color}`}>
              {result.level}
            </h2>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              {result.description}
            </p>
          </div>

          {/* Info Box */}
          <div className="bg-muted/50 rounded-2xl p-6 flex gap-4">
            <Info className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
            <div className="text-sm text-muted-foreground leading-relaxed">
              <p className="font-medium text-foreground mb-2">Important Note:</p>
              <p>
                This AI analysis is a screening tool and not a diagnostic instrument. 
                A comprehensive evaluation by qualified healthcare professionals is 
                essential for accurate diagnosis and appropriate care planning.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid md:grid-cols-2 gap-4 pt-4">
            <Link to="/upload" className="w-full">
              <Button
                variant="outline"
                className="w-full rounded-full py-6"
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload Another Image
              </Button>
            </Link>
            
            <Link to="/" className="w-full">
              <Button
                className="w-full gradient-primary text-white rounded-full py-6 font-semibold shadow-soft hover:scale-105 transition-smooth"
              >
                <Home className="w-4 h-4 mr-2" />
                Go Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Result;
