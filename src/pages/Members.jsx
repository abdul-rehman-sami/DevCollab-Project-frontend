import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Plus } from "lucide-react";
import Membercard from "../components/Membercard";
import MemberForm from "../components/MemberForm";

// The sidebar and top bar come from DashboardLayout,
// so this file only has what is inside the page.
function Members() {
  // The logged-in user, passed down from DashboardLayout
  const user = useOutletContext();
  const isOwner = user.role === "owner";

  // Every member account
  const [members, setMembers] = useState([]);

  // true while loading them from the backend
  const [loading, setLoading] = useState(true);

  // "Add Member" form open?
  const [showCreateForm, setShowCreateForm] = useState(false);

  // The member being edited (or null)
  const [editing, setEditing] = useState(null);

  // Load the members once, when the page opens
  useEffect(() => {
    async function loadMembers() {
      try {
        const response = await fetch("/api/members");
        const data = await response.json();

        if (response.ok) {
          setMembers(data.members);
        }
      } catch {
        // Backend not reachable: just show the empty list
      }

      setLoading(false);
    }

    loadMembers();
  }, []);

  // CREATE: the form saved a new member
  function handleCreated(newMember) {
    setMembers([newMember, ...members]); // add it to the top of the list
    setShowCreateForm(false);
  }

  // EDIT: the form saved changes
  function handleUpdated(updatedMember) {
    // Swap the old version in the list for the new one
    setMembers(
      members.map((member) => (member._id === updatedMember._id ? updatedMember : member))
    );
    setEditing(null);
  }

  // DELETE: ask first, then delete in the backend and remove from the list
  async function handleDelete(memberToDelete) {
    const sure = window.confirm(`Remove "${memberToDelete.name}"?`);
    if (!sure) return;

    try {
      const response = await fetch("/api/members/" + memberToDelete._id, {
        method: "DELETE",
      });

      if (!response.ok) {
        const data = await response.json();
        alert(data.message);
        return;
      }

      setMembers(members.filter((member) => member._id !== memberToDelete._id));
    } catch {
      alert("Can't reach the server. Is the backend running?");
    }
  }

  return (
    <div>
      {/* Page title + "Add Member" button */}
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-darkblue">Members</h1>

        {/* Only an owner can add members */}
        {isOwner && (
          <button
            onClick={() => setShowCreateForm(true)}
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-sapling bg-darkblue rounded-xl hover:opacity-90 cursor-pointer"
          >
            <Plus size={18} />
            Add Member
          </button>
        )}
      </div>

      {/* 1. Loading */}
      {loading && <p className="mt-8 text-slate-400">Loading...</p>}

      {/* 2. Nothing yet */}
      {!loading && members.length === 0 && (
        <div className="mt-8 py-16 text-center border-2 border-dashed border-slate-200 rounded-2xl">
          <p className="text-slate-500">No members yet.</p>
          <p className="mt-1 text-sm text-slate-400">Click "Add Member" to add your first one.</p>
        </div>
      )}

      {/* 3. The list of cards */}
      {!loading && members.length > 0 && (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {members.map((member) => (
            <Membercard
              key={member._id}
              member={member}
              onEdit={isOwner ? () => setEditing(member) : undefined}
              onDelete={isOwner ? () => handleDelete(member) : undefined}
            />
          ))}
        </div>
      )}

      {/* Add Member pop-up */}
      {showCreateForm && (
        <MemberForm onClose={() => setShowCreateForm(false)} onSaved={handleCreated} />
      )}

      {/* Edit Member pop-up */}
      {editing && (
        <MemberForm member={editing} onClose={() => setEditing(null)} onSaved={handleUpdated} />
      )}
    </div>
  );
}

export default Members;
