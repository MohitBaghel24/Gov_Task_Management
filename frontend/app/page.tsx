"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

export default function Dashboard() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Monsoon Plantation Prep", status: "Pending", priority: "High" },
    { id: 2, title: "Forest Patrol Schedule", status: "In Progress", priority: "Medium" },
  ]);

  return (
    <div className="min-h-screen bg-bg-neutral-light p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Summary Cards */}
        <Card className="border-brand-forest-green">
          <CardHeader>
            <CardTitle className="text-brand-primary-dark">Total Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">42</p>
          </CardContent>
        </Card>
        <Card className="border-brand-forest-green">
          <CardHeader>
            <CardTitle className="text-brand-primary-dark">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">12</p>
          </CardContent>
        </Card>
        <Card className="border-brand-forest-green">
          <CardHeader>
            <CardTitle className="text-brand-primary-dark">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">30</p>
          </CardContent>
        </Card>
        <Card className="border-brand-gold-accent">
          <CardHeader>
            <CardTitle className="text-brand-primary-dark">Urgent</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">5</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Tasks */}
      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-brand-primary-dark">Recent Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tasks.map((task) => (
                <div key={task.id} className="flex justify-between items-center p-4 border rounded-lg">
                  <div>
                    <h3 className="font-semibold">{task.title}</h3>
                    <p className="text-sm text-gray-500">Status: {task.status}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-1 text-xs rounded-full bg-brand-forest-green text-white">
                      {task.priority}
                    </span>
                    <Button variant="outline" size="sm">View</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}