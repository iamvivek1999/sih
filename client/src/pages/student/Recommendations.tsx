import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { mockStudentAPI } from '../../services/mockStudentData';
import { useToast } from '../../components/ui/use-toast';
import { 
  Briefcase, 
  MapPin, 
  Clock, 
  DollarSign, 
  Building2, 
  Target,
  TrendingUp,
  Users,
  Calendar,
  Award,
  Loader2,
  RefreshCw
} from 'lucide-react';
import { formatDate, getMatchScoreColor, getMatchScoreLabel } from '../../lib/utils';

const Recommendations: React.FC = () => {
  const [refreshing, setRefreshing] = useState(false);
  const { toast } = useToast();

  const { data: recommendations, isLoading, error, refetch } = useQuery({
    queryKey: ['studentRecommendations'],
    queryFn: mockStudentAPI.getRecommendations,
    retry: 1
  });

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await refetch();
      toast({
        title: "Recommendations updated!",
        description: "Your personalized recommendations have been refreshed.",
      });
    } catch (error) {
      toast({
        title: "Failed to refresh",
        description: "Could not update recommendations. Please try again.",
        variant: "destructive",
      });
    } finally {
      setRefreshing(false);
    }
  };

  const handleApply = async (internshipId: string, title: string) => {
    try {
      await mockStudentAPI.applyForInternship(internshipId, {
        cover_letter: `I am excited to apply for the ${title} position. I believe my skills and enthusiasm make me a great fit for this opportunity.`
      });
      
      toast({
        title: "Application submitted!",
        description: `Successfully applied for ${title}`,
      });
      
      // Refresh recommendations to remove applied internship
      refetch();
    } catch (error: any) {
      toast({
        title: "Application failed",
        description: error.response?.data?.message || "Could not submit application",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-indigo-600" />
          <p className="text-gray-600">Loading personalized recommendations...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">Unable to Load Recommendations</h3>
        <p className="text-gray-600 mb-4">There was an error loading your personalized recommendations.</p>
        <Button onClick={handleRefresh} disabled={refreshing}>
          {refreshing ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Refreshing...
            </>
          ) : (
            <>
              <RefreshCw className="mr-2 h-4 w-4" />
              Try Again
            </>
          )}
        </Button>
      </div>
    );
  }

  const recommendationsList = recommendations?.data?.recommendations || [];

  if (recommendationsList.length === 0) {
    return (
      <div className="text-center py-12">
        <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No Recommendations Available</h3>
        <p className="text-gray-600 mb-4">
          We couldn't find any matching internships at the moment. 
          Try updating your profile or check back later.
        </p>
        <Button onClick={handleRefresh} disabled={refreshing}>
          {refreshing ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Refreshing...
            </>
          ) : (
            <>
              <RefreshCw className="mr-2 h-4 w-4" />
              Refresh Recommendations
            </>
          )}
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">AI Recommendations</h1>
          <p className="text-gray-600 mt-1">
            Personalized internship recommendations based on your profile
          </p>
        </div>
        <Button onClick={handleRefresh} disabled={refreshing} variant="outline">
          {refreshing ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Refreshing...
            </>
          ) : (
            <>
              <RefreshCw className="mr-2 h-4 w-4" />
              Refresh
            </>
          )}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {recommendationsList.map((rec: any, index: number) => (
          <Card key={rec.internship_id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-xl mb-2">{rec.title}</CardTitle>
                  <CardDescription className="flex items-center text-base">
                    <Building2 className="h-4 w-4 mr-2" />
                    {rec.company_name}
                  </CardDescription>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getMatchScoreColor(rec.match_score)}`}>
                  {rec.match_score.toFixed(1)}%
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Match Score Details */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Match Breakdown
                </h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Skills: </span>
                    <span className="font-medium">{rec.skill_similarity.toFixed(1)}%</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Location: </span>
                    <span className="font-medium">{rec.location_match.toFixed(1)}%</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Sector: </span>
                    <span className="font-medium">{rec.sector_interest.toFixed(1)}%</span>
                  </div>
                  {rec.affirmative_action_boost > 0 && (
                    <div>
                      <span className="text-gray-600">AA Boost: </span>
                      <span className="font-medium text-purple-600">+{rec.affirmative_action_boost.toFixed(1)}%</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Internship Details */}
              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span>
                    {rec.location?.city}, {rec.location?.state}
                    {rec.location?.type === 'remote' && ' (Remote)'}
                    {rec.location?.type === 'hybrid' && ' (Hybrid)'}
                  </span>
                </div>

                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="h-4 w-4 mr-2" />
                  <span>{rec.duration_months} months</span>
                </div>

                <div className="flex items-center text-sm text-gray-600">
                  <DollarSign className="h-4 w-4 mr-2" />
                  <span>₹{rec.stipend.toLocaleString()}/month</span>
                </div>

                <div className="flex items-center text-sm text-gray-600">
                  <Award className="h-4 w-4 mr-2" />
                  <span className="capitalize">{rec.sector}</span>
                </div>
              </div>

              {/* Match Reasons */}
              {rec.match_reasons && (
                <div className="bg-blue-50 rounded-lg p-4">
                  <h5 className="font-medium text-blue-900 mb-2">Why this matches you:</h5>
                  {rec.match_reasons.strengths && rec.match_reasons.strengths.length > 0 && (
                    <div className="mb-2">
                      <p className="text-sm text-blue-800">
                        <strong>Strengths:</strong> {rec.match_reasons.strengths.join(', ')}
                      </p>
                    </div>
                  )}
                  {rec.match_reasons.recommendations && rec.match_reasons.recommendations.length > 0 && (
                    <div>
                      <p className="text-sm text-blue-800">
                        <strong>Recommendation:</strong> {rec.match_reasons.recommendations.join(', ')}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Action Button */}
              <div className="pt-4 border-t">
                <Button
                  onClick={() => handleApply(rec.internship_id, rec.title)}
                  className="w-full"
                  size="lg"
                >
                  Apply Now
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Summary */}
      <Card className="bg-indigo-50 border-indigo-200">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-indigo-900">
                Found {recommendationsList.length} personalized recommendations
              </h3>
              <p className="text-indigo-700 text-sm mt-1">
                These internships are ranked by how well they match your profile and preferences.
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-indigo-600">
                Last updated: {new Date().toLocaleTimeString()}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Recommendations;
