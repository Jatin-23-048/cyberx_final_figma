import { useState, useEffect } from "react";
import { BookOpen, PlayCircle, FileText, Award, Clock, Users, ChevronRight, Star, Search } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import StorageService, { EducationalContent as EduContent } from "../services/StorageService";
import { useAuth } from "../contexts/AuthContext";
import { toast } from "sonner@2.0.3";

export function EducationalContent() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [content, setContent] = useState<EduContent[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCourse, setSelectedCourse] = useState<EduContent | null>(null);
  const [isCourseOpen, setIsCourseOpen] = useState(false);
  const { updateUser } = useAuth();

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = () => {
    const loadedContent = StorageService.getEducationalContent();
    setContent(loadedContent);
  };

  const handleEnroll = (courseId: number) => {
    StorageService.enrollInCourse(courseId);
    loadContent();
    
    // Update user stats
    const user = StorageService.getUser();
    if (user) {
      updateUser({ 
        coursesCompleted: user.coursesCompleted + 1,
        securityScore: Math.min(100, user.securityScore + 10)
      });
    }
    
    StorageService.addActivity('course', `Enrolled in a new course`);
    toast.success("Successfully enrolled in course!");
  };

  const handleContinue = (courseId: number) => {
    const course = content.find(c => c.id === courseId);
    if (course) {
      // Simulate progress
      const newProgress = Math.min(100, course.progress + 25);
      StorageService.updateCourseProgress(courseId, newProgress);
      loadContent();
      
      if (newProgress === 100) {
        toast.success("Course completed! 🎉");
        StorageService.addActivity('course', `Completed '${course.title}' course`);
      } else {
        toast.success(`Progress updated: ${newProgress}%`);
      }
    }
  };

  const handleReadArticle = (title: string) => {
    const user = StorageService.getUser();
    if (user) {
      updateUser({ 
        articlesRead: user.articlesRead + 1,
        securityScore: Math.min(100, user.securityScore + 2)
      });
    }
    StorageService.addActivity('article', `Read '${title}'`);
    toast.success("Article completed! +2 Security Score");
  };

  const handleStartQuiz = (quizTitle: string) => {
    toast.info("Quiz feature coming soon!");
    StorageService.addActivity('quiz', `Started quiz: ${quizTitle}`);
  };

  const handleViewCourse = (course: EduContent) => {
    setSelectedCourse(course);
    setIsCourseOpen(true);
  };

  const articles = [
    {
      id: 1,
      title: "The Rise of AI-Powered Phishing Attacks",
      description: "How cybercriminals are using artificial intelligence to create more convincing attacks",
      category: "Security",
      readTime: "5 min read",
      author: "Dr. Sarah Chen",
      published: "2 days ago",
      type: "article"
    },
    {
      id: 2,
      title: "Zero-Day Vulnerabilities Explained",
      description: "Understanding the most dangerous type of security flaw",
      category: "Vulnerabilities",
      readTime: "8 min read",
      author: "Mike Rodriguez",
      published: "1 week ago",
      type: "article"
    },
    {
      id: 3,
      title: "Building a Security-First Mindset",
      description: "Developing habits that keep you safe in the digital world",
      category: "Best Practices",
      readTime: "6 min read",
      author: "Alex Thompson",
      published: "3 days ago",
      type: "article"
    },
    {
      id: 4,
      title: "Ransomware: Prevention and Recovery",
      description: "A comprehensive guide to protecting against and recovering from ransomware attacks",
      category: "Malware",
      readTime: "12 min read",
      author: "Jennifer Liu",
      published: "1 week ago",
      type: "article"
    }
  ];

  const quizzes = [
    {
      id: 1,
      title: "Phishing Detection Challenge",
      description: "Test your ability to spot phishing attempts",
      category: "Security",
      questions: 15,
      timeLimit: "10 mins",
      difficulty: "Intermediate",
      attempts: 0,
      bestScore: 0,
      type: "quiz"
    },
    {
      id: 2,
      title: "Password Strength Assessment",
      description: "Evaluate your password creation skills",
      category: "Best Practices",
      questions: 10,
      timeLimit: "5 mins",
      difficulty: "Beginner",
      attempts: 0,
      bestScore: 0,
      type: "quiz"
    },
    {
      id: 3,
      title: "Malware Identification Quiz",
      description: "Learn to recognize different types of malware",
      category: "Malware",
      questions: 12,
      timeLimit: "8 mins",
      difficulty: "Advanced",
      attempts: 0,
      bestScore: 0,
      type: "quiz"
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800 border-green-200';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Advanced': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const filteredContent = content.filter(item =>
    searchQuery === "" || 
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-4 space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Educational Content</h2>
        <p className="text-muted-foreground">Enhance your cybersecurity knowledge</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search courses, articles, and quizzes..."
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <Tabs defaultValue="courses" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="articles">Articles</TabsTrigger>
          <TabsTrigger value="quizzes">Quizzes</TabsTrigger>
        </TabsList>

        <TabsContent value="courses" className="space-y-4">
          <div className="grid gap-4">
            {filteredContent.map((course) => (
              <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1 flex-1">
                      <CardTitle className="flex items-center gap-2">
                        <BookOpen className="h-5 w-5 text-blue-600" />
                        {course.title}
                      </CardTitle>
                      <CardDescription>{course.description}</CardDescription>
                    </div>
                    <Badge className={getDifficultyColor(course.difficulty)}>
                      {course.difficulty}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {course.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {course.students.toLocaleString()}
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      {course.rating}
                    </div>
                  </div>

                  {course.enrolled && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                    </div>
                  )}

                  <div className="flex gap-2">
                    {course.enrolled ? (
                      <Button 
                        className="flex-1"
                        onClick={() => handleContinue(course.id)}
                      >
                        {course.progress === 100 ? 'Review' : 'Continue Learning'}
                      </Button>
                    ) : (
                      <Button 
                        className="flex-1"
                        onClick={() => handleEnroll(course.id)}
                      >
                        Enroll Now
                      </Button>
                    )}
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleViewCourse(course)}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredContent.length === 0 && (
            <Card>
              <CardContent className="p-12 text-center">
                <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">No courses found matching your search</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="articles" className="space-y-4">
          <div className="grid gap-4">
            {articles.map((article) => (
              <Card key={article.id} className="hover:shadow-md transition-shadow cursor-pointer">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-green-600" />
                    {article.title}
                  </CardTitle>
                  <CardDescription>{article.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <Badge variant="outline">{article.category}</Badge>
                    <span>{article.readTime}</span>
                    <span>By {article.author}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Published {article.published}</span>
                  </div>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => handleReadArticle(article.title)}
                  >
                    Read Article
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="quizzes" className="space-y-4">
          <div className="grid gap-4">
            {quizzes.map((quiz) => (
              <Card key={quiz.id} className="border-l-4 border-l-purple-500 hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-purple-600" />
                    {quiz.title}
                  </CardTitle>
                  <CardDescription>{quiz.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="space-y-1">
                      <span className="font-medium">Questions:</span>
                      <p className="text-muted-foreground">{quiz.questions}</p>
                    </div>
                    <div className="space-y-1">
                      <span className="font-medium">Time Limit:</span>
                      <p className="text-muted-foreground">{quiz.timeLimit}</p>
                    </div>
                    <div className="space-y-1">
                      <span className="font-medium">Category:</span>
                      <p className="text-muted-foreground">{quiz.category}</p>
                    </div>
                    <div className="space-y-1">
                      <span className="font-medium">Difficulty:</span>
                      <Badge className={getDifficultyColor(quiz.difficulty)} variant="outline">
                        {quiz.difficulty}
                      </Badge>
                    </div>
                  </div>

                  <Button 
                    className="w-full"
                    onClick={() => handleStartQuiz(quiz.title)}
                  >
                    <PlayCircle className="h-4 w-4 mr-2" />
                    Start Quiz
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Learning Path Suggestion */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5 text-blue-600" />
            Recommended Learning Path
          </CardTitle>
          <CardDescription>
            Based on your progress and current threat landscape
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {content.slice(0, 3).map((course, index) => (
              <div key={course.id} className="flex items-center gap-3">
                <div className={`w-8 h-8 ${
                  course.enrolled ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'
                } rounded-full flex items-center justify-center text-sm font-bold`}>
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-medium">{course.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {course.enrolled ? `${course.progress}% complete` : 'Not started'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Course Details Dialog */}
      <Dialog open={isCourseOpen} onOpenChange={setIsCourseOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-blue-600" />
              {selectedCourse?.title}
            </DialogTitle>
            <DialogDescription>
              {selectedCourse?.description}
            </DialogDescription>
          </DialogHeader>
          
          {selectedCourse && (
            <div className="space-y-4">
              <div className="flex gap-2">
                <Badge className={getDifficultyColor(selectedCourse.difficulty)}>
                  {selectedCourse.difficulty}
                </Badge>
                <Badge variant="outline">{selectedCourse.category}</Badge>
              </div>

              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="font-semibold mb-1">Duration</p>
                  <p className="text-muted-foreground">{selectedCourse.duration}</p>
                </div>
                <div>
                  <p className="font-semibold mb-1">Students</p>
                  <p className="text-muted-foreground">{selectedCourse.students.toLocaleString()}</p>
                </div>
                <div>
                  <p className="font-semibold mb-1">Rating</p>
                  <p className="text-muted-foreground">⭐ {selectedCourse.rating}</p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2">What you'll learn:</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>Core concepts and fundamentals</li>
                  <li>Practical skills and techniques</li>
                  <li>Real-world applications</li>
                  <li>Best practices and recommendations</li>
                </ul>
              </div>

              {selectedCourse.enrolled ? (
                <Button 
                  className="w-full"
                  onClick={() => {
                    handleContinue(selectedCourse.id);
                    setIsCourseOpen(false);
                  }}
                >
                  Continue Learning
                </Button>
              ) : (
                <Button 
                  className="w-full"
                  onClick={() => {
                    handleEnroll(selectedCourse.id);
                    setIsCourseOpen(false);
                  }}
                >
                  Enroll in This Course
                </Button>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
