"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface CreatePostDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;

  title: string;
  setTitle: (value: string) => void;

  category: string;
  setCategory: (value: string) => void;

  content: string;
  setContent: (value: string) => void;

  isPending: boolean;
  error?: Error | null;

  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

export default function CreatePostDialog({
  open,
  onOpenChange,
  title,
  setTitle,
  category,
  setCategory,
  content,
  setContent,
  isPending,
  error,
  onSubmit,
}: CreatePostDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger render={<Button>Create Post</Button>} />
      <DialogContent className="sm:max-w-150">
        <DialogHeader>
          <DialogTitle>Create a new post</DialogTitle>

          <DialogDescription>
            Share something with the community.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit} className="space-y-5">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>

            <Input
              id="title"
              placeholder="Enter post title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>

            <Input
              id="category"
              placeholder="e.g. Technology"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            />
          </div>

          {/* Content */}
          <div className="space-y-2">
            <Label htmlFor="content">Content</Label>

            <Textarea
              id="content"
              placeholder="Write your post..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={8}
              required
            />
          </div>

          {error && (
            <p className="text-sm text-destructive">
              {error.message}
            </p>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={isPending}
          >
            {isPending ? "Creating..." : "Create Post"}
          </Button>
        </form>
      </DialogContent>
    </Dialog >
  );
}