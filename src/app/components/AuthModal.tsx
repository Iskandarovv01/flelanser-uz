import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/app/components/ui/dialog';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';

type User = { name: string; role: 'freelancer' | 'employer' };

interface AuthModalProps {
  triggerLabel?: string;
  onAuthenticate: (u: User) => void;
}

export function AuthModal({ triggerLabel = 'Log in / Sign up', onAuthenticate }: AuthModalProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState<User['role']>('freelancer');

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!name.trim()) return;
    onAuthenticate({ name: name.trim(), role });
    setOpen(false);
    setName('');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" onClick={() => setOpen(true)}>{triggerLabel}</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Quick sign in</DialogTitle>
          <DialogDescription>Use a mock account to navigate to your dashboard.</DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="space-y-4 py-2">
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Full name</label>
            <Input value={name} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)} placeholder="Your name" />
          </div>

          <div>
            <label className="text-sm text-gray-600 mb-1 block">Role</label>
            <div className="flex gap-2">
              <Button variant={role === 'freelancer' ? 'default' : 'outline'} onClick={() => setRole('freelancer')}>Freelancer</Button>
              <Button variant={role === 'employer' ? 'default' : 'outline'} onClick={() => setRole('employer')}>Employer</Button>
            </div>
          </div>

          <DialogFooter>
            <div className="w-full flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit" onClick={submit}>Continue</Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
