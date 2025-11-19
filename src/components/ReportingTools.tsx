import { useState, useEffect } from "react";
import { Flag, AlertTriangle, FileText, Send, CheckCircle, Clock, Shield } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Alert, AlertDescription } from "./ui/alert";
import StorageService, { SecurityReport } from "../services/StorageService";
import { useAuth } from "../contexts/AuthContext";
import { toast } from "sonner@2.0.3";

export function ReportingTools() {
  const [reportType, setReportType] = useState("");
  const [reportTitle, setReportTitle] = useState("");
  const [description, setDescription] = useState("");
  const [severity, setSeverity] = useState("medium");
  const [reports, setReports] = useState<SecurityReport[]>([]);
  const { updateUser } = useAuth();

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = () => {
    const loadedReports = StorageService.getSecurityReports();
    setReports(loadedReports);
  };

  const reportCategories = [
    { value: "phishing", label: "Phishing Attempt" },
    { value: "malware", label: "Malware/Virus" },
    { value: "suspicious-website", label: "Suspicious Website" },
    { value: "data-breach", label: "Data Breach" },
    { value: "social-engineering", label: "Social Engineering" },
    { value: "suspicious-activity", label: "Suspicious Network Activity" },
    { value: "other", label: "Other Security Concern" }
  ];

  const handleSubmitReport = () => {
    if (!reportType || !reportTitle.trim() || !description.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    StorageService.submitReport(reportType, reportTitle, description, severity);
    
    // Update user stats
    const user = StorageService.getUser();
    if (user) {
      updateUser({ 
        reportsSubmitted: user.reportsSubmitted + 1,
        securityScore: Math.min(100, user.securityScore + 5)
      });
    }
    
    loadReports();
    toast.success("Report submitted successfully! +5 Security Score");
    
    // Reset form
    setReportType("");
    setReportTitle("");
    setDescription("");
    setSeverity("medium");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'submitted': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'under-review': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'resolved': return 'bg-green-100 text-green-800 border-green-200';
      case 'closed': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="p-4 space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Security Reporting</h2>
        <p className="text-muted-foreground">Report suspicious activities and threats</p>
      </div>

      {/* Reporting Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <FileText className="h-6 w-6 mx-auto mb-2 text-blue-600" />
            <p className="text-xl font-bold">{reports.length}</p>
            <p className="text-xs text-muted-foreground">Total Reports</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Clock className="h-6 w-6 mx-auto mb-2 text-yellow-600" />
            <p className="text-xl font-bold">{reports.filter(r => r.status === 'submitted' || r.status === 'under-review').length}</p>
            <p className="text-xs text-muted-foreground">Pending</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <CheckCircle className="h-6 w-6 mx-auto mb-2 text-green-600" />
            <p className="text-xl font-bold">{reports.filter(r => r.status === 'resolved').length}</p>
            <p className="text-xs text-muted-foreground">Resolved</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="submit" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="submit">Submit Report</TabsTrigger>
          <TabsTrigger value="my-reports">My Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="submit" className="space-y-6">
          <Alert>
            <Shield className="h-4 w-4" />
            <AlertDescription>
              Help keep the community safe by reporting security threats. All reports are reviewed by our security team.
            </AlertDescription>
          </Alert>

          <Card>
            <CardHeader>
              <CardTitle>Report a Security Threat</CardTitle>
              <CardDescription>
                Provide as much detail as possible to help us address the issue
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="report-type">Report Type *</Label>
                <Select value={reportType} onValueChange={setReportType}>
                  <SelectTrigger id="report-type">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {reportCategories.map((category) => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  placeholder="Brief description of the threat"
                  value={reportTitle}
                  onChange={(e) => setReportTitle(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="severity">Severity</Label>
                <Select value={severity} onValueChange={setSeverity}>
                  <SelectTrigger id="severity">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Detailed Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Provide detailed information about the security threat..."
                  className="min-h-32"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Include URLs, email addresses, timestamps, or any other relevant information
                </p>
              </div>

              <Button onClick={handleSubmitReport} className="w-full">
                <Send className="h-4 w-4 mr-2" />
                Submit Report
              </Button>
            </CardContent>
          </Card>

          {/* Quick Reporting Guidelines */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Reporting Guidelines</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <span className="text-green-600">✓</span>
                  <span>Include specific details: URLs, email addresses, timestamps</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-600">✓</span>
                  <span>Screenshot or copy suspicious messages (without clicking links)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-600">✓</span>
                  <span>Note any unusual behavior or red flags you observed</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600">✗</span>
                  <span>Don't interact with suspicious links or attachments</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600">✗</span>
                  <span>Don't provide personal or sensitive information in the report</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="my-reports" className="space-y-4">
          {reports.length > 0 ? (
            <div className="space-y-4">
              {reports.map((report) => (
                <Card key={report.id}>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <CardTitle className="text-lg">{report.title}</CardTitle>
                        </div>
                        <CardDescription className="flex items-center gap-2">
                          <Flag className="h-4 w-4" />
                          {report.type}
                        </CardDescription>
                      </div>
                      <div className="flex flex-col gap-2 items-end">
                        <Badge className={getStatusColor(report.status)}>
                          {report.status.toUpperCase().replace('-', ' ')}
                        </Badge>
                        <Badge className={getSeverityColor(report.severity)}>
                          {report.severity.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm">{report.description}</p>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Report ID:</span>
                        <p className="text-muted-foreground">#{report.id}</p>
                      </div>
                      <div>
                        <span className="font-medium">Status:</span>
                        <p className="text-muted-foreground">{report.status.replace('-', ' ')}</p>
                      </div>
                      <div>
                        <span className="font-medium">Submitted:</span>
                        <p className="text-muted-foreground">{report.submittedAt}</p>
                      </div>
                      <div>
                        <span className="font-medium">Last Update:</span>
                        <p className="text-muted-foreground">{report.lastUpdate}</p>
                      </div>
                    </div>

                    {report.status === 'submitted' && (
                      <Alert>
                        <Clock className="h-4 w-4" />
                        <AlertDescription>
                          Your report is pending review. Our security team will investigate this shortly.
                        </AlertDescription>
                      </Alert>
                    )}

                    {report.status === 'under-review' && (
                      <Alert>
                        <AlertTriangle className="h-4 w-4" />
                        <AlertDescription>
                          Our security team is currently investigating this report. We'll update you soon.
                        </AlertDescription>
                      </Alert>
                    )}

                    {report.status === 'resolved' && (
                      <Alert>
                        <CheckCircle className="h-4 w-4" />
                        <AlertDescription>
                          This report has been resolved. Thank you for helping keep our community safe!
                        </AlertDescription>
                      </Alert>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground mb-2">No reports yet</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Submit your first security report to help keep the community safe
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
