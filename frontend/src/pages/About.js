import React from 'react';
import { Info, Heart, GraduationCap, Target, Users, Mail } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export default function About() {
  return (
    <div className="min-h-screen bg-paper" data-testid="about-page">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary/10 via-white to-accent/5 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
              <Info className="w-6 h-6 text-white" />
            </div>
            <Badge className="bg-primary/10 text-primary border-0">
              About Us
            </Badge>
          </div>
          <h1 className="font-poppins text-3xl md:text-4xl font-bold text-secondary mb-3">
            About EatWell UNN
          </h1>
          <p className="text-textMuted max-w-2xl">
            A student-focused platform to help you eat well without overspending.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Mission */}
        <Card className="mb-8 border-gray-100 overflow-hidden">
          <div className="bg-primary/5 p-6 border-b border-primary/10">
            <div className="flex items-center gap-3">
              <Target className="w-6 h-6 text-primary" />
              <h2 className="font-poppins text-xl font-semibold text-secondary">Our Mission</h2>
            </div>
          </div>
          <CardContent className="p-6">
            <p className="text-textMuted leading-relaxed">
              <strong className="text-secondary">EatWell UNN</strong> is a student-focused platform created to help students 
              at Lobachevsky State University find affordable meals, halal food options, and cheap groceries 
              near campus.
            </p>
            <p className="text-textMuted leading-relaxed mt-4">
              The goal of the platform is to make student life easier by helping students eat well 
              without overspending. We understand the challenges of managing a tight budget while 
              maintaining good nutrition during your studies.
            </p>
          </CardContent>
        </Card>

        {/* Features */}
        <div className="grid sm:grid-cols-2 gap-6 mb-8">
          <Card className="border-gray-100">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-poppins font-semibold text-lg text-secondary mb-2">For Students</h3>
              <p className="text-sm text-textMuted">
                Designed specifically for UNN students, including international students who need 
                halal food options or budget-friendly meals.
              </p>
            </CardContent>
          </Card>

          <Card className="border-gray-100">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <GraduationCap className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-poppins font-semibold text-lg text-secondary mb-2">Campus Focused</h3>
              <p className="text-sm text-textMuted">
                All food places are located near the university campus, making it easy to grab 
                a quick meal between classes.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* What We Offer */}
        <Card className="mb-8 border-gray-100">
          <CardContent className="p-6">
            <h2 className="font-poppins text-xl font-semibold text-secondary mb-4">What We Offer</h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {[
                'Affordable meal finder with price filters',
                'Dedicated halal food section',
                'Campus cafeteria listings',
                'Grocery store price guide',
                'Student-friendly recipes',
                'Interactive food map',
                'Budget tracking tools',
                'Smart meal recommendations',
                'Quick meals for breaks',
                'User reviews and ratings',
              ].map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2 text-textMuted">
                  <div className="w-2 h-2 bg-primary rounded-full shrink-0"></div>
                  {feature}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Creator Section */}
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="p-8 text-center">
            <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-10 h-10 text-white" />
            </div>
            <p className="text-textMuted mb-2">This website was created by</p>
            <h3 className="font-poppins text-2xl font-bold text-secondary mb-1">
              Ahzam Zafar
            </h3>
            <p className="text-textMuted">
              Student ID: <span className="font-mono font-medium">s25380705</span>
            </p>
            <div className="mt-6 pt-6 border-t border-primary/20">
              <p className="text-sm text-textMuted">
                Built as a demo project for presentation purposes. 
                <br />
                Lobachevsky State University of Nizhny Novgorod
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Contact */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 text-textMuted">
            <Mail className="w-4 h-4" />
            <span className="text-sm">For inquiries about this project</span>
          </div>
        </div>
      </div>
    </div>
  );
}
