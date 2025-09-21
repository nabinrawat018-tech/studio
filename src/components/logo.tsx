import { BookText } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-3" aria-label="IT Notes Hub">
      <div className="bg-gradient-to-br from-[#923FFF] via-[#583FFF] to-[#7DBFFF] p-2 rounded-lg">
        <BookText className="h-6 w-6 text-white" />
      </div>
      <span className="text-xl font-bold tracking-tight">
        IT Notes Hub
      </span>
    </div>
  );
}
