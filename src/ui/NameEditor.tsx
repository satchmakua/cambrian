/**
 * A name the player can change: a heading that turns into a field at the quill. Enter
 * keeps the name, Escape or leaving the field puts it back as it was, and an empty name
 * is refused. Where the player has named the thing, a second button gives it back the
 * name the game gave it.
 *
 * Holds no state of its own beyond the typing: whoever shows it keeps the name (a
 * species' in its world, a creature's on the breeder's card, a kept creature's in the
 * collection).
 */
import { type ReactElement, type ReactNode, useState } from 'react';
import { cleanName, NAME_MAX } from '../sim/called';
import { Icon } from './menu/icons';

/**
 * A heading with a quill to rename what it names.
 *
 * @param props - What it names and how a name is kept.
 * @param props.name - The name shown now (the player's, or the game's).
 * @param props.given - The name the game gave (shown as the field's hint).
 * @param props.renamed - Whether the player has named it (offers the game's name back).
 * @param props.onRename - Called with a cleaned name, or null to give back the game's.
 * @param props.children - How the name is drawn while it is not being typed (default: the
 *   name).
 * @param props.what - What is named, for the buttons' words ("species", "creature").
 * @returns The heading.
 */
export function NameEditor({
  name,
  given,
  renamed,
  onRename,
  children,
  what = 'species',
}: {
  name: string;
  given: string;
  renamed: boolean;
  onRename: (name: string | null) => void;
  children?: ReactNode;
  what?: string;
}): ReactElement {
  const [typing, setTyping] = useState<string | null>(null);
  const [refused, setRefused] = useState(false);
  const keep = (): void => {
    if (typing === null) return;
    const clean = cleanName(typing);
    if (!clean) {
      setRefused(true);
      return;
    }
    if (clean !== name) onRename(clean);
    setTyping(null);
    setRefused(false);
  };
  if (typing !== null) {
    return (
      <span className="name-editor typing">
        <input
          autoFocus
          value={typing}
          maxLength={NAME_MAX + 8}
          placeholder={renamed || name ? given : 'a name of your own'}
          aria-label={`A name for this ${what}`}
          onChange={(e) => {
            setTyping(e.target.value);
            setRefused(false);
          }}
          onKeyDown={(e) => {
            e.stopPropagation();
            if (e.key === 'Enter') keep();
            if (e.key === 'Escape') setTyping(null);
          }}
          onBlur={() => setTyping(null)}
          onFocus={(e) => e.target.select()}
        />
        {refused && <small className="refused">a name needs a letter or two</small>}
      </span>
    );
  }
  return (
    <span className="name-editor">
      {children ?? name}
      <button
        className="mini quill"
        onClick={(e) => {
          e.stopPropagation();
          setTyping(name);
        }}
        onPointerDown={(e) => e.stopPropagation()}
        title={`give this ${what} a name of your own`}
        aria-label={`Rename this ${what}`}
      >
        <Icon name="quill" />
      </button>
      {renamed && (
        <button
          className="mini unname"
          onClick={(e) => {
            e.stopPropagation();
            onRename(null);
          }}
          onPointerDown={(e) => e.stopPropagation()}
          title={`take your name away: back to ${given}`}
          aria-label="Take your name away"
        >
          <Icon name="again" />
        </button>
      )}
    </span>
  );
}
