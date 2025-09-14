import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { mockAdminAPI } from '../../services/mockAdminData';
import { Download, FileText, TrendingUp, Users, Loader2 } from 'lucide-react';

const Reports: React.FC = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [reportType, setReportType] = useState('application');
  const [dateRange, setDateRange] = useState('last-month');

  const { data: reportsData, isLoading, error } = useQuery({
    queryKey: ['adminReports'],
    queryFn: mockAdminAPI.getReports,
    retry: 1
  });

  const reports = reportsData?.data?.reports || [];

  const handleGenerateReport = async () => {
    setIsGenerating(true);
    try {
      await mockAdminAPI.generateReport({
        type: reportType,
        date_range: dateRange,
        filters: ['All data']
      });
      // Refresh reports
      window.location.reload();
    } catch (error) {
      console.error('Failed to generate report:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-indigo-600" />
          <p className="text-gray-600">Loading reports...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium text-gray-900 mb-2">Unable to Load Reports</h3>
        <p className="text-gray-600">There was an error loading reports.</p>
      </div>
    );
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'application':
        return <FileText className="h-5 w-5" />;
      case 'demographics':
        return <Users className="h-5 w-5" />;
      case 'industry':
        return <TrendingUp className="h-5 w-5" />;
      case 'ai':
        return <TrendingUp className="h-5 w-5" />;
      default:
        return <FileText className="h-5 w-5" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Reports</h1>
        <Button onClick={handleGenerateReport} disabled={isGenerating}>
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Download className="h-4 w-4 mr-2" />
              Generate New Report
            </>
          )}
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reports.map((report) => (
          <Card key={report.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {report.title}
              </CardTitle>
              {getIcon(report.type)}
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                {report.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  Generated: {report.date}
                </span>
                <Button 
                  variant="outline" 
                  size="sm"
                  disabled={report.status === 'generating'}
                >
                  {report.status === 'generating' ? (
                    <>
                      <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Download className="h-3 w-3 mr-1" />
                      Download
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Report Generation</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">Report Type</label>
              <select 
                className="w-full p-2 border rounded-md"
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
              >
                <option value="application">Application Report</option>
                <option value="demographics">Demographics Report</option>
                <option value="industry">Industry Report</option>
                <option value="ai">AI Performance Report</option>
                <option value="allocation">Allocation Report</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Date Range</label>
              <select 
                className="w-full p-2 border rounded-md"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
              >
                <option value="last-month">Last Month</option>
                <option value="last-quarter">Last Quarter</option>
                <option value="last-year">Last Year</option>
                <option value="custom">Custom Range</option>
              </select>
            </div>
          </div>
          <Button className="mt-4" onClick={handleGenerateReport} disabled={isGenerating}>
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              'Generate Report'
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Reports;
