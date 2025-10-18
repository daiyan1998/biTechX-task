'use client'
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useRouter, useSearchParams } from "next/navigation";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const SearchBar = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  return (
    <div className="relative w-full max-w-md">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
      defaultValue={searchParams.get('searchedText') || ''}
      onChange={(e) => {
        const params = new URLSearchParams(searchParams)
        params.set('searchedText',e.target.value)
        router.push(`/?${params.toString()}`)
      }}
        type="text"
        className="pl-10"
      />
    </div>
  );
};
