import React, { useState } from 'react';
import { Note, User } from '../types';
import * as storage from '../services/storage';
import { Plus, CheckCircle, Clock } from 'lucide-react';
import Modal from '../components/Modal';

interface NotesProps {
  notes: Note[];
  user: User;
  refreshData: () => void;
}

const Notes: React.FC<NotesProps> = ({ notes, user, refreshData }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [description, setDescription] = useState('');
  
  const isAdmin = user.role === 'admin';

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    const newNote: Note = {
      id: Date.now().toString(),
      userId: user.id,
      userName: user.name,
      description,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    storage.saveNote(newNote);
    setDescription('');
    refreshData();
    setIsModalOpen(false);
  };

  const handleApprove = (id: string) => {
    storage.approveNote(id);
    refreshData();
  };

  const sortedNotes = [...notes].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
        <div>
           <h2 className="text-2xl font-bold text-gray-900">Daily Notes</h2>
           <p className="text-gray-500 text-sm">Track daily activities and approvals.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
        >
          <Plus size={18} className="mr-2" />
          Add Note
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {sortedNotes.map(note => (
          <div key={note.id} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                    {note.userName.charAt(0).toUpperCase()}
                 </div>
                 <div>
                    <h4 className="text-sm font-bold text-gray-900">{note.userName}</h4>
                    <p className="text-xs text-gray-400">{new Date(note.createdAt).toLocaleString()}</p>
                 </div>
              </div>
              <div className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1
                  ${note.status === 'Approved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                   {note.status === 'Approved' ? <CheckCircle size={12}/> : <Clock size={12}/>}
                   {note.status}
              </div>
            </div>
            <p className="text-gray-600 text-sm whitespace-pre-wrap leading-relaxed">{note.description}</p>
            
            {isAdmin && note.status === 'Pending' && (
              <div className="mt-4 pt-4 border-t border-gray-50 flex justify-end">
                <button
                  onClick={() => handleApprove(note.id)}
                  className="px-3 py-1.5 text-xs font-medium bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
                >
                  Approve Note
                </button>
              </div>
            )}
          </div>
        ))}
        {sortedNotes.length === 0 && (
           <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300 text-gray-400">
              No notes available. Start by adding one.
           </div>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Note"
      >
        <form onSubmit={handleAddNote} className="space-y-4">
           <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">User</label>
             <input type="text" value={user.name} disabled className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-500" />
           </div>
           <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
             <textarea
               required
               rows={4}
               className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none"
               value={description}
               onChange={e => setDescription(e.target.value)}
               placeholder="Enter detailed note..."
             />
           </div>
           <div className="flex justify-end pt-2">
             <button
               type="submit"
               className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-md transition-colors"
             >
               Submit Note
             </button>
           </div>
        </form>
      </Modal>
    </div>
  );
};

export default Notes;
