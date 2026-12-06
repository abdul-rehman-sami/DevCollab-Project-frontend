// "Or continue with" + Google / GitHub buttons.
// Used on both the Login and Register pages.
// The buttons don't do anything yet.

function SocialButtons() {
  const buttonStyle =
    "flex-1 py-2.5 text-sm font-medium text-darkblue bg-white rounded-xl shadow-sm hover:shadow-md cursor-pointer";

  return (
    <div className="mt-8">
      <p className="text-center text-xs text-slate-400">Or continue with</p>

      <div className="mt-4 flex gap-3">
        <button type="button" className={buttonStyle}>
          Google
        </button>
        <button type="button" className={buttonStyle}>
          GitHub
        </button>
      </div>
    </div>
  );
}

export default SocialButtons;
