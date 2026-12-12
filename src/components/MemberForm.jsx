import { useState } from "react";
import { X } from "lucide-react";

// A pop-up form to add a new member account OR edit one.
//   member            -> (optional) the member to edit. Leave it out to add a new one.
//   onClose()         -> called when the user clicks Cancel or X
//   onSaved(member)   -> called after the backend saved it
function MemberForm({ member, onClose, onSaved }) {
  // Are we editing? (true if a member was given)
  const isEditing = member !== undefined;

  const [name, setName] = useState(isEditing ? member.name : "");
  const [email, setEmail] = useState(isEditing ? member.email : "");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(isEditing ? member.role : "member");
  const [position, setPosition] = useState(isEditing ? member.position : "");

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false); // true while waiting for the backend

  // Runs when the user clicks "Add" or "Save"
  async function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading

    // 1. Name and email are always required. A new member also needs a password.
    if (name.trim() === "" || email.trim() === "" || (!isEditing && password.trim() === "")) {
      setError("Please fill in all fields.");
      return;
    }

    // 2. Send the details to the backend, which saves them in the database
    setError("");
    setSaving(true);

    try {
      // Adding  -> POST /api/members
      // Editing -> PUT  /api/members/<id>
      const url = isEditing ? "/api/members/" + member._id : "/api/members";
      const method = isEditing ? "PUT" : "POST";

      const response = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role, position }),
      });

      const data = await response.json();

      // 3. If the backend says no, show its message
      if (!response.ok) {
        setError(data.message);
        setSaving(false);
        return;
      }

      // 4. Saved! Give the member to the page, which closes this form
      onSaved(data.member);
    } catch {
      setError("Can't reach the server. Is the backend running?");
      setSaving(false);
    }
  }

  // Same style for every input box
  const inputStyle =
    "w-full px-3 py-2.5 text-sm text-darkblue bg-white border border-slate-200 rounded-lg outline-none focus:border-darkblue";
  const labelStyle = "block mb-1.5 text-sm font-medium text-slate-700";

  return (
    // Dark see-through background over the whole page
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/40">
      {/* White box */}
      <div className="w-full max-w-lg max-h-full overflow-y-auto p-6 bg-white rounded-2xl shadow-2xl">
        {/* Heading + close button */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-semibold text-darkblue">
            {isEditing ? "Edit Member" : "Add Member"}
          </h2>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 rounded-lg hover:bg-slate-100 cursor-pointer"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label htmlFor="name" className={labelStyle}>Name</label>
            <input
              id="name"
              type="text"
              placeholder="Ali Khan"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className={inputStyle}
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className={labelStyle}>Email</label>
            <input
              id="email"
              type="email"
              placeholder="ali@mail.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={inputStyle}
            />
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className={labelStyle}>Password</label>
            <input
              id="password"
              type="password"
              placeholder={isEditing ? "Leave blank to keep the current password" : "At least 6 characters"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={inputStyle}
            />
          </div>

          {/* Role + Position side by side */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="role" className={labelStyle}>Role</label>
              <select
                id="role"
                value={role}
                onChange={(event) => setRole(event.target.value)}
                className={inputStyle}
              >
                <option value="member">Member</option>
                <option value="owner">Owner</option>
              </select>
            </div>

            <div>
              <label htmlFor="position" className={labelStyle}>Position</label>
              <input
                id="position"
                type="text"
                placeholder="Developer"
                value={position}
                onChange={(event) => setPosition(event.target.value)}
                className={inputStyle}
              />
            </div>
          </div>

          {/* Error message (only shows when there is an error) */}
          {error && (
            <p className="p-2.5 text-sm text-red-600 bg-red-50 rounded-lg">{error}</p>
          )}

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 text-sm font-medium text-sapling bg-darkblue rounded-lg hover:opacity-90 disabled:opacity-60 cursor-pointer"
            >
              {saving ? "Saving..." : isEditing ? "Save changes" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default MemberForm;
