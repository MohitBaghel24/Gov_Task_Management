"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Mic, Loader2 } from "lucide-react";

export default function CreateTask() {
  const [taskInput, setTaskInput] = useState("");
  const [aiPreview, setAiPreview] = useState({
    title: "",
    description: "",
    priority: "Medium",
    deadline: "",
    assignee: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleVoiceInput = () => {
    setIsLoading(true);
    // Simulate AI processing
    setTimeout(() => {
      setAiPreview({
        title: "Monsoon Plantation Prep",
        description: "Prepare the forest area for monsoon plantation by June 15, 2026.",
        priority: "High",
        deadline: "2026-06-15",
        assignee: "Field Worker 1",
      });
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-bg-neutral-light p-6">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-brand-primary-dark">Create New Task</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Input Block */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="task-input" className="text-brand-primary-dark">
                  Describe the Task
                </Label>
                <Textarea
                  id="task-input"
                  value={taskInput}
                  onChange={(e) => setTaskInput(e.target.value)}
                  placeholder="Type or use voice input..."
                  className="min-h-[200px] border-brand-forest-green"
                />
              </div>
              <Button
                onClick={handleVoiceInput}
                className="bg-brand-forest-green hover:bg-brand-forest-green/90"
                disabled={isLoading}
              >
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Mic className="mr-2 h-4 w-4" />
                )}
                {isLoading ? "Processing..." : "Use Voice Input"}
              </Button>
            </div>

            {/* AI Preview */}
            <div className="space-y-4">
              <div>
                <Label className="text-brand-primary-dark">AI-Generated Preview</Label>
                <div className="p-4 border rounded-lg bg-bg-warm-canvas">
                  <h3 className="font-semibold">{aiPreview.title || "Task Title"}</h3>
                  <p className="text-sm mt-2">
                    {aiPreview.description || "Task description will appear here."}
                  </p>
                  <div className="mt-4 space-y-2">
                    <p className="text-sm">
                      <strong>Priority:</strong> {aiPreview.priority || "Medium"}
                    </p>
                    <p className="text-sm">
                      <strong>Deadline:</strong> {aiPreview.deadline || "Not set"}
                    </p>
                    <p className="text-sm">
                      <strong>Assignee:</strong> {aiPreview.assignee || "Not assigned"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Manual Overrides */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="priority" className="text-brand-primary-dark">
                    Priority
                  </Label>
                  <Select defaultValue="Medium">
                    <SelectTrigger id="priority" className="border-brand-forest-green">
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Low">Low</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                      <SelectItem value="Urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="deadline" className="text-brand-primary-dark">
                    Deadline
                  </Label>
                  <Input id="deadline" type="date" className="border-brand-forest-green" />
                </div>
                <Button className="w-full bg-brand-forest-green hover:bg-brand-forest-green/90">
                  Create Task
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}