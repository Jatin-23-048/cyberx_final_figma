import { useState, useEffect } from "react";
import { AlertTriangle, Filter, Clock, MapPin, ExternalLink, Bookmark, BookmarkCheck, Search, RefreshCw } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import StorageService, { ThreatAlert } from "../services/StorageService";
import { toast } from "sonner@2.0.3";

export function ThreatAlerts() {
  const [filter, setFilter] = useState("all");
  const [alerts, setAlerts] = useState<ThreatAlert[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAlert, setSelectedAlert] = useState<ThreatAlert | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  useEffect(() => {
    loadAlerts();
  }, []);

  const loadAlerts = () => {
    const loadedAlerts = StorageService.getThreatAlerts();
    setAlerts(loadedAlerts);
  };

  const handleRefresh = () => {
    loadAlerts();
    toast.success("Alerts refreshed");
  };

  const handleBookmark = (alertId: number) => {
    StorageService.toggleBookmark(alertId);
    loadAlerts();
    const alert = alerts.find(a => a.id === alertId);
    toast.success(alert?.bookmarked ? "Removed from bookmarks" : "Added to bookmarks");
  };

  const handleViewDetails = (alert: ThreatAlert) => {
    setSelectedAlert(alert);
    setIsDetailOpen(true);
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-red-50 text-red-700 border-red-200';
      case 'monitoring': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'mitigated': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'resolved': return 'bg-green-50 text-green-700 border-green-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getBorderColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'border-l-red-500';
      case 'high': return 'border-l-orange-500';
      case 'medium': return 'border-l-yellow-500';
      case 'low': return 'border-l-green-500';
      default: return 'border-l-gray-500';
    }
  };

  const filteredAlerts = alerts.filter(alert => {
    const matchesCategory = filter === "all" || alert.category === filter;
    const matchesSearch = searchQuery === "" || 
      alert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alert.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const renderAlertCard = (alert: ThreatAlert) => (
    <Card key={alert.id} className={`border-l-4 ${getBorderColor(alert.severity)}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1 flex-1">
            <CardTitle className="flex items-center gap-2 text-lg">
              <AlertTriangle className={`h-5 w-5 ${
                alert.severity === 'critical' ? 'text-red-500' :
                alert.severity === 'high' ? 'text-orange-500' :
                alert.severity === 'medium' ? 'text-yellow-500' :
                'text-green-500'
              }`} />
              {alert.title}
            </CardTitle>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              {alert.time}
              <MapPin className="h-4 w-4 ml-2" />
              {alert.location}
            </div>
          </div>
          <div className="flex flex-col gap-2 items-end">
            <Badge className={getSeverityColor(alert.severity)}>
              {alert.severity.toUpperCase()}
            </Badge>
            <Badge variant="outline" className={getStatusColor(alert.status)}>
              {alert.status.toUpperCase()}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm">{alert.description}</p>
        
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="font-medium">Source:</span>
            <p className="text-muted-foreground">{alert.source}</p>
          </div>
          <div>
            <span className="font-medium">Affected:</span>
            <p className="text-muted-foreground">{alert.affected}</p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button size="sm" className="flex-1" onClick={() => handleViewDetails(alert)}>
            View Details
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => handleBookmark(alert.id)}
          >
            {alert.bookmarked ? (
              <BookmarkCheck className="h-4 w-4 text-blue-600" />
            ) : (
              <Bookmark className="h-4 w-4" />
            )}
          </Button>
          <Button variant="outline" size="sm">
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Threat Alerts</h2>
          <p className="text-muted-foreground">Real-time cybersecurity threat intelligence</p>
        </div>
        <Button variant="outline" size="sm" onClick={handleRefresh}>
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search alerts..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Filter by category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="malware">Malware</SelectItem>
            <SelectItem value="phishing">Phishing</SelectItem>
            <SelectItem value="vulnerability">Vulnerabilities</SelectItem>
            <SelectItem value="breach">Data Breaches</SelectItem>
            <SelectItem value="supply-chain">Supply Chain</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="active" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
          <TabsTrigger value="resolved">Resolved</TabsTrigger>
          <TabsTrigger value="bookmarked">Bookmarked</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          {filteredAlerts.filter(alert => alert.status === 'active').length > 0 ? (
            filteredAlerts.filter(alert => alert.status === 'active').map(renderAlertCard)
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <AlertTriangle className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">No active alerts found</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="monitoring" className="space-y-4">
          {filteredAlerts.filter(alert => alert.status === 'monitoring').length > 0 ? (
            filteredAlerts.filter(alert => alert.status === 'monitoring').map(renderAlertCard)
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <AlertTriangle className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">No alerts being monitored</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="resolved" className="space-y-4">
          {filteredAlerts.filter(alert => alert.status === 'resolved' || alert.status === 'mitigated').length > 0 ? (
            filteredAlerts.filter(alert => alert.status === 'resolved' || alert.status === 'mitigated').map(renderAlertCard)
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <AlertTriangle className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">No resolved alerts</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="bookmarked" className="space-y-4">
          {filteredAlerts.filter(alert => alert.bookmarked).length > 0 ? (
            filteredAlerts.filter(alert => alert.bookmarked).map(renderAlertCard)
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <Bookmark className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">No bookmarked alerts</p>
                <p className="text-sm text-muted-foreground mt-2">Bookmark important alerts to access them quickly</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {/* Alert Details Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className={`h-5 w-5 ${
                selectedAlert?.severity === 'critical' ? 'text-red-500' :
                selectedAlert?.severity === 'high' ? 'text-orange-500' :
                'text-yellow-500'
              }`} />
              {selectedAlert?.title}
            </DialogTitle>
            <DialogDescription>
              Detailed threat information and recommendations
            </DialogDescription>
          </DialogHeader>
          
          {selectedAlert && (
            <div className="space-y-4">
              <div className="flex gap-2">
                <Badge className={getSeverityColor(selectedAlert.severity)}>
                  {selectedAlert.severity.toUpperCase()}
                </Badge>
                <Badge variant="outline" className={getStatusColor(selectedAlert.status)}>
                  {selectedAlert.status.toUpperCase()}
                </Badge>
                <Badge variant="outline">{selectedAlert.category}</Badge>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Description</h4>
                <p className="text-sm text-muted-foreground">{selectedAlert.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-1">Source</h4>
                  <p className="text-sm text-muted-foreground">{selectedAlert.source}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Location</h4>
                  <p className="text-sm text-muted-foreground">{selectedAlert.location}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Affected Systems</h4>
                  <p className="text-sm text-muted-foreground">{selectedAlert.affected}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Time</h4>
                  <p className="text-sm text-muted-foreground">{selectedAlert.time}</p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Recommendations</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>Monitor affected systems closely</li>
                  <li>Apply security patches immediately</li>
                  <li>Review access logs for suspicious activity</li>
                  <li>Educate users about this specific threat</li>
                </ul>
              </div>

              <div className="flex gap-2">
                <Button className="flex-1">Learn More</Button>
                <Button variant="outline" onClick={() => handleBookmark(selectedAlert.id)}>
                  {selectedAlert.bookmarked ? <BookmarkCheck className="h-4 w-4 mr-2" /> : <Bookmark className="h-4 w-4 mr-2" />}
                  {selectedAlert.bookmarked ? 'Bookmarked' : 'Bookmark'}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
