import Announcement from '../models/Announcement.js';

export async function getAnnouncements(request, response) {
  const announcements = await Announcement.find()
    .populate('author', 'name email')
    .sort({ createdAt: -1 });

  return response.json(announcements);
}

export async function createAnnouncement(request, response) {
  const { title, description } = request.body;

  if (!title || !description) {
    return response.status(400).json({ message: 'Title and description are required.' });
  }

  const announcement = await Announcement.create({
    title,
    description,
    author: request.user._id,
  });

  const populated = await announcement.populate('author', 'name email');

  return response.status(201).json(populated);
}

export async function updateAnnouncement(request, response) {
  const { title, description } = request.body;
  const { id } = request.params;

  const announcement = await Announcement.findById(id);

  if (!announcement) {
    return response.status(404).json({ message: 'Announcement not found.' });
  }

  announcement.title = title || announcement.title;
  announcement.description = description || announcement.description;

  await announcement.save();
  const populated = await announcement.populate('author', 'name email');

  return response.json(populated);
}

export async function deleteAnnouncement(request, response) {
  const { id } = request.params;
  const announcement = await Announcement.findById(id);

  if (!announcement) {
    return response.status(404).json({ message: 'Announcement not found.' });
  }

  await announcement.deleteOne();

  return response.json({ message: 'Announcement deleted.' });
}
