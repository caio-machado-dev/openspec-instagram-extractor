#!/usr/bin/env python3
"""
Fetches video metadata from an Instagram profile using instaloader.
Outputs one JSON object per line to stdout.
Progress and warnings go to stderr.

Usage: python instaloader_helper.py <username> [session_username]
"""

import sys
import json

try:
    import instaloader
except ImportError:
    print("Error: instaloader not installed. Run: pip install instaloader", file=sys.stderr)
    sys.exit(1)


def main():
    if len(sys.argv) < 2:
        print("Usage: instaloader_helper.py <username> [session_username] [max_posts]", file=sys.stderr)
        sys.exit(1)

    username = sys.argv[1]
    session_user = sys.argv[2] if len(sys.argv) > 2 and sys.argv[2] else None
    max_posts = int(sys.argv[3]) if len(sys.argv) > 3 else 50

    L = instaloader.Instaloader()

    if session_user:
        try:
            L.load_session_from_file(session_user)
            print(f"Loaded session for {session_user}.", file=sys.stderr)
        except FileNotFoundError:
            print(
                f"Warning: No saved session for '{session_user}'.\n"
                f"  To create one, run: instaloader --login={session_user}",
                file=sys.stderr,
            )
        except Exception as e:
            print(f"Warning: Could not load session: {e}", file=sys.stderr)

    try:
        profile = instaloader.Profile.from_username(L.context, username)
    except instaloader.exceptions.ProfileNotExistsException:
        print(f"Error: Profile @{username} not found.", file=sys.stderr)
        sys.exit(1)
    except Exception as e:
        print(f"Error fetching profile @{username}: {e}", file=sys.stderr)
        sys.exit(1)

    print(f"Scanning up to {max_posts} most recent posts...", file=sys.stderr)
    count = 0
    scanned = 0
    for post in profile.get_posts():
        scanned += 1
        print(f"\r  Scanned {scanned}/{max_posts} posts, {count} video(s) found...", end="", file=sys.stderr, flush=True)
        if scanned > max_posts:
            break
        if not post.is_video:
            continue
        try:
            print(json.dumps({
                "id": post.shortcode,
                "url": f"https://www.instagram.com/p/{post.shortcode}/",
                "views": post.video_view_count or 0,
                "likes": post.likes,
                "rawDate": post.date_utc.strftime("%Y%m%d"),
                "timestamp": post.date_utc.strftime("%Y-%m-%d"),
            }), flush=True)
            count += 1
        except Exception as e:
            print(f"\nWarning: skipping post: {e}", file=sys.stderr)

    print(f"\nDone. Found {count} video(s) in {scanned} posts scanned.", file=sys.stderr)


if __name__ == "__main__":
    main()
