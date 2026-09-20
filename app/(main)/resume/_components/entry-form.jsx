// app/resume/_components/entry-form.jsx
"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format, parse } from "date-fns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { entrySchema } from "@/app/lib/schema";
import { Sparkles, PlusCircle, X, Loader2, ExternalLink } from "lucide-react";
import { improveWithAI } from "@/actions/resume";
import { toast } from "sonner";
import useFetch from "@/hooks/use-fetch";

const formatDisplayDate = (dateString) => {
  if (!dateString) return "";
  const date = parse(dateString, "yyyy-MM", new Date());
  return format(date, "MMM yyyy");
};

export function EntryForm({ type, entries = [], onChange }) {
  const [isAdding, setIsAdding] = useState(false);

  const isEducation = type?.toLowerCase() === "education";
  const isProject = type?.toLowerCase() === "project";

  const config = isEducation
    ? {
        addTitle: "Add Education",
        buttonText: "Add Education",
        field1Label: "Degree / Field of Study",
        field1Placeholder: "e.g. Bachelor of Technology in Computer Science",
        field1Error: "Degree or field of study is required",
        field2Label: "School / University / College",
        field2Placeholder: "e.g. Delhi University / Stanford University",
        field2Error: "School or University name is required",
        showLink: false,
        startDateLabel: "Start Date",
        endDateLabel: "End Date (or Expected)",
        currentLabel: "Currently studying here",
        descriptionLabel: "Education Description & Highlights",
        descriptionPlaceholder: "Mention your GPA/CGPA, honors, key coursework, academic projects...",
        cardTitle: (item) => `${item.title} at ${item.organization}`,
      }
    : isProject
    ? {
        addTitle: "Add Project",
        buttonText: "Add Project",
        field1Label: "Project Name",
        field1Placeholder: "e.g. Career Vault - AI Career Platform",
        field1Error: "Project name is required",
        field2Label: "Technologies Used / Tech Stack",
        field2Placeholder: "e.g. Next.js, React, Node.js, PostgreSQL, Tailwind",
        field2Error: "Technologies used are required",
        showLink: true,
        linkLabel: "Project / Demo Link (Optional)",
        linkPlaceholder: "e.g. https://github.com/username/project",
        startDateLabel: "Start Date",
        endDateLabel: "End Date",
        currentLabel: "Ongoing Project",
        descriptionLabel: "Project Description & Key Achievements",
        descriptionPlaceholder: "Describe the project's purpose, key features built, architecture, and impact...",
        cardTitle: (item) => `${item.title} (${item.organization})`,
      }
    : {
        addTitle: "Add Work Experience",
        buttonText: "Add Experience",
        field1Label: "Job Title / Position",
        field1Placeholder: "e.g. Senior Software Engineer",
        field1Error: "Job title is required",
        field2Label: "Company / Organization",
        field2Placeholder: "e.g. Google / Microsoft",
        field2Error: "Company name is required",
        showLink: false,
        startDateLabel: "Start Date",
        endDateLabel: "End Date",
        currentLabel: "Currently working here",
        descriptionLabel: "Role Description & Key Accomplishments",
        descriptionPlaceholder: "Describe your responsibilities, key achievements, and impact...",
        cardTitle: (item) => `${item.title} @ ${item.organization}`,
      };

  const {
    register,
    handleSubmit: handleValidation,
    formState: { errors },
    reset,
    watch,
    setValue,
  } = useForm({
    resolver: zodResolver(entrySchema),
    defaultValues: {
      title: "",
      organization: "",
      startDate: "",
      endDate: "",
      description: "",
      current: false,
      link: "",
    },
  });

  const current = watch("current");

  const handleAdd = handleValidation((data) => {
    const formattedEntry = {
      ...data,
      startDate: formatDisplayDate(data.startDate),
      endDate: data.current ? "" : formatDisplayDate(data.endDate),
    };

    onChange([...entries, formattedEntry]);

    reset();
    setIsAdding(false);
  });

  const handleDelete = (index) => {
    const newEntries = entries.filter((_, i) => i !== index);
    onChange(newEntries);
  };

  const {
    loading: isImproving,
    fn: improveWithAIFn,
    data: improvedContent,
    error: improveError,
  } = useFetch(improveWithAI);

  useEffect(() => {
    if (improvedContent && !isImproving) {
      setValue("description", improvedContent);
      toast.success("Description improved successfully!");
    }
    if (improveError) {
      toast.error(improveError.message || "Failed to improve description");
    }
  }, [improvedContent, improveError, isImproving, setValue]);

  const handleImproveDescription = async () => {
    const description = watch("description");
    if (!description) {
      toast.error("Please enter a description first");
      return;
    }

    await improveWithAIFn({
      current: description,
      type: type.toLowerCase(), // 'experience', 'education', or 'project'
    });
  };

  return (
    <div className="space-y-4">
      <div className="space-y-4">
        {entries.map((item, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <span>{config.cardTitle(item)}</span>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline inline-flex items-center gap-1 text-xs"
                  >
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </CardTitle>
              <Button
                variant="outline"
                size="icon"
                type="button"
                onClick={() => handleDelete(index)}
              >
                <X className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {item.current
                  ? `${item.startDate} - Present`
                  : `${item.startDate} - ${item.endDate}`}
              </p>
              <p className="mt-2 text-sm whitespace-pre-wrap">
                {item.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {isAdding && (
        <Card>
          <CardHeader>
            <CardTitle>{config.addTitle}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor={`title-${type}`}>{config.field1Label}</Label>
                <Input
                  id={`title-${type}`}
                  placeholder={config.field1Placeholder}
                  {...register("title")}
                />
                {errors.title && (
                  <p className="text-sm text-red-500">{config.field1Error}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor={`organization-${type}`}>{config.field2Label}</Label>
                <Input
                  id={`organization-${type}`}
                  placeholder={config.field2Placeholder}
                  {...register("organization")}
                />
                {errors.organization && (
                  <p className="text-sm text-red-500">
                    {config.field2Error}
                  </p>
                )}
              </div>
            </div>

            {config.showLink && (
              <div className="space-y-2">
                <Label htmlFor={`link-${type}`}>{config.linkLabel}</Label>
                <Input
                  id={`link-${type}`}
                  placeholder={config.linkPlaceholder}
                  {...register("link")}
                />
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor={`startDate-${type}`}>{config.startDateLabel}</Label>
                <Input
                  id={`startDate-${type}`}
                  type="month"
                  {...register("startDate")}
                />
                {errors.startDate && (
                  <p className="text-sm text-red-500">
                    {errors.startDate.message}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor={`endDate-${type}`}>{config.endDateLabel}</Label>
                <Input
                  id={`endDate-${type}`}
                  type="month"
                  {...register("endDate")}
                  disabled={current}
                />
                {errors.endDate && (
                  <p className="text-sm text-red-500">
                    {errors.endDate.message}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id={`current-${type?.toLowerCase()}`}
                className="h-4 w-4 rounded border-gray-300 accent-primary"
                {...register("current")}
                onChange={(e) => {
                  setValue("current", e.target.checked);
                  if (e.target.checked) {
                    setValue("endDate", "");
                  }
                }}
              />
              <Label
                htmlFor={`current-${type?.toLowerCase()}`}
                className="cursor-pointer text-sm font-normal"
              >
                {config.currentLabel}
              </Label>
            </div>

            <div className="space-y-2">
              <Label htmlFor={`desc-${type}`}>{config.descriptionLabel}</Label>
              <Textarea
                id={`desc-${type}`}
                placeholder={config.descriptionPlaceholder}
                className="h-32"
                {...register("description")}
              />
              {errors.description && (
                <p className="text-sm text-red-500">
                  {errors.description.message}
                </p>
              )}
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleImproveDescription}
              disabled={isImproving || !watch("description")}
            >
              {isImproving ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Improving with AI...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2 text-primary" />
                  Improve with AI
                </>
              )}
            </Button>
          </CardContent>
          <CardFooter className="flex justify-end space-x-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                reset();
                setIsAdding(false);
              }}
            >
              Cancel
            </Button>
            <Button type="button" onClick={handleAdd}>
              <PlusCircle className="h-4 w-4 mr-2" />
              Add Entry
            </Button>
          </CardFooter>
        </Card>
      )}

      {!isAdding && (
        <Button
          className="w-full"
          variant="outline"
          onClick={() => setIsAdding(true)}
        >
          <PlusCircle className="h-4 w-4 mr-2" />
          {config.buttonText}
        </Button>
      )}
    </div>
  );
}
