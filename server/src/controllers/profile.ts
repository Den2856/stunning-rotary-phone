import { Request, Response } from 'express';
import UserProfile from '../models/profile/UserProfile'; 
import Conversation from "../models/profile/Conversation"; 
import ProfileProject from "../models/profile/ProfileProject"; 
import { User } from '../models/User';


export const getMe = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.userId);
    
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

export async function listProjects(req: Request, res: Response): Promise<void> {
  try {
    const projects = await ProfileProject.find();
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: "Error fetching projects" });
  }
}

export async function listConversations(req: Request, res: Response): Promise<void> {
  try {
    const conversations = await Conversation.find();
    res.json(conversations);
  } catch (error) {
    res.status(500).json({ message: "Error fetching conversations" });
  }
}

export async function createProject(req: Request, res: Response): Promise<void> {
  const { title, description } = req.body;

  const newProject = new ProfileProject({
    title,
    description,
  });

  try {
    await newProject.save();
    res.status(201).json(newProject);
  } catch (error) {
    res.status(500).json({ message: "Error creating project" });
  }
}

export const patchSettings = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.userId;
    const updatedSettings = req.body;

    const user = await User.findByIdAndUpdate(
      userId,
      { $set: { settings: updatedSettings } },
      { new: true, runValidators: true }
    );

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    res.status(200).json(user.settings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error updating settings" });
  }
};

export const getSettings = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    res.status(200).json(user.settings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};