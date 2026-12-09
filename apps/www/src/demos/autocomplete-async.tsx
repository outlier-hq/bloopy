import { useRef, useState } from "react";

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompleteStatus,
} from "@/components/ui/autocomplete";
import { Avatar } from "@/components/ui/avatar";
import { Field, FieldLabel } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";

interface Friend {
  username: string;
  name: string;
}

const everyone: Friend[] = [
  { name: "Ada Okafor", username: "ada" },
  { name: "Bayu Pratama", username: "bayu" },
  { name: "Chloé Martin", username: "chloe" },
  { name: "Dani Herrera", username: "dani" },
  { name: "Emi Tanaka", username: "emi" },
  { name: "Farah Haddad", username: "farah" },
  { name: "Gita Sari", username: "gita" },
  { name: "Hana Kim", username: "hana" },
];

// A stand-in for your server. It answers after a short wait, as a real search would.
const searchFriends = async (query: string) => {
  // oxlint-disable-next-line promise/avoid-new -- A timer has no promise API in the browser.
  await new Promise((resolve) => {
    setTimeout(resolve, 500);
  });

  const text = query.trim().toLowerCase();

  return everyone.filter(
    (friend) =>
      friend.username.includes(text) || friend.name.toLowerCase().includes(text)
  );
};

export const Demo = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Friend[]>([]);
  const [searching, setSearching] = useState(false);
  // The latest query, so an answer to an older one is ignored.
  const latest = useRef("");

  const search = async (text: string) => {
    setQuery(text);
    latest.current = text;

    if (text.trim() === "") {
      setResults([]);
      setSearching(false);

      return;
    }

    setSearching(true);
    const found = await searchFriends(text);

    if (latest.current === text) {
      setResults(found);
      setSearching(false);
    }
  };

  const status = (() => {
    if (searching) {
      return (
        <>
          {/* The status already speaks, so the spinner stays silent. */}
          <Spinner aria-hidden="true" size="sm" className="text-primary-ink" />
          Searching…
        </>
      );
    }

    if (query.trim() === "") {
      return null;
    }

    if (results.length === 0) {
      return `No one called “${query.trim()}”. Check the spelling.`;
    }

    return results.length === 1
      ? "1 person found"
      : `${results.length} people found`;
  })();

  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Invite a friend</FieldLabel>
      <Autocomplete
        items={results}
        value={query}
        onValueChange={(text) => {
          void search(text);
        }}
        // The server filters, so show every result it sends back.
        filter={null}
        itemToStringValue={(friend: Friend) => friend.username}
      >
        <AutocompleteInput placeholder="Search by name or username" />
        <AutocompleteContent>
          <AutocompleteStatus>{status}</AutocompleteStatus>
          <AutocompleteList>
            {(friend: Friend) => (
              <AutocompleteItem key={friend.username} value={friend}>
                <span className="flex items-center gap-3">
                  {/* The name follows in text, so the avatar stays silent. */}
                  <Avatar aria-hidden="true" size="sm" name={friend.name} />
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate">{friend.name}</span>
                    <span className="text-muted-foreground truncate text-sm font-semibold">
                      @{friend.username}
                    </span>
                  </span>
                </span>
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
    </Field>
  );
};
