import { useEffect, useState } from 'react';
import { Lock, LogOut, ShieldAlert, X } from 'lucide-react';
import { signInWithPopup, signOut, User } from 'firebase/auth';
import { auth, googleProvider, OWNER_EMAIL } from '../firebase';

interface OwnerAuthModalProps {
  open: boolean;
  user: User | null;
  isOwner: boolean;
  onClose: () => void;
  onAuthorized: () => void;
}

export function OwnerAuthModal({
  open,
  user,
  isOwner,
  onClose,
  onAuthorized,
}: OwnerAuthModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  if (!open) return null;

  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      const signedEmail = cred.user.email?.toLowerCase();
      if (signedEmail === OWNER_EMAIL && cred.user.emailVerified) {
        onAuthorized();
        onClose();
      } else {
        setError(
          'هذا الحساب غير مصرح له بتعديل الملف. التعديل متاح فقط لمالك الملف الشخصي.'
        );
      }
    } catch (err) {
      if (
        err instanceof Error &&
        (err.message.includes('popup-closed-by-user') ||
          err.message.includes('cancelled-popup-request'))
      ) {
        setError('');
      } else {
        setError('تعذر إتمام تسجيل الدخول. يرجى المحاولة مرة أخرى.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    setError('');
    await signOut(auth);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-label="دخول المالك لتعديل الملف"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111116] text-[#0E0E10] dark:text-[#F4F4F5] border border-[#E4E4E7] dark:border-[#24242C] p-6 md:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="w-11 h-11 rounded-xl bg-[#2563EB]/12 text-[#2563EB] dark:text-[#60A5FA] flex items-center justify-center">
            <Lock className="w-5 h-5" aria-hidden="true" />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#71717A] hover:text-[#0E0E10] dark:hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <h2 className="mt-5 font-display text-xl font-bold text-[#0E0E10] dark:text-white">
          تعديل الملف محمي للمالك فقط
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
          يمكن للجميع تصفح الملف، بينما يقتصر التعديل والحفظ على حساب مالك الملف الموثّق عبر Google.
        </p>

        {user && !isOwner ? (
          <div className="mt-5 p-4 rounded-xl bg-[#FEF2F2] dark:bg-[#7F1D1D]/20 border border-[#FECACA] dark:border-[#991B1B]/40 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-[#DC2626] dark:text-[#F87171] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-xs leading-relaxed text-[#991B1B] dark:text-[#FCA5A5]">
              <p className="font-semibold">حساب غير مصرح له بالتعديل</p>
              <p className="mt-1 font-mono" dir="ltr">
                {user.email}
              </p>
            </div>
          </div>
        ) : null}

        {error ? (
          <p role="alert" className="mt-4 text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
            {error}
          </p>
        ) : null}

        <div className="mt-7 flex flex-col gap-3">
          {user && !isOwner ? (
            <button
              type="button"
              onClick={handleSignOut}
              className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-xl bg-[#111116] dark:bg-white text-white dark:text-[#0E0E10] text-sm font-semibold cursor-pointer"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>تسجيل الخروج والتبديل لحساب المالك</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>
                {loading ? 'جاري التحقق...' : 'تسجيل الدخول بحساب Google'}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="w-full h-10 text-sm font-medium text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0E0E10] dark:hover:text-white cursor-pointer"
          >
            متابعة التصفح فقط
          </button>
        </div>
      </div>
    </div>
  );
}
