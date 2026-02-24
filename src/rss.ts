import { XMLParser } from "fast-xml-parser";

export type RSSFeed = {
  channel: {
    title: string;
    link: string;
    description: string;
    item: RSSItem[];
  };
};

export type RSSItem = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
};

export async function fetchFeed(url: string): Promise<RSSFeed> {
  const response = await fetch(url, {
    headers: { "User-Agent": "gator" },
  });
  const xmlString = await response.text();

  const parser = new XMLParser();
  const parsed = parser.parse(xmlString);

  const channel = parsed.rss?.channel;
  if (!channel) throw new Error("Invalid RSS feed: missing channel field");

  const rawItems = channel.item;
  const items: RSSItem[] = [];

  if (rawItems) {
    const itemsArray = Array.isArray(rawItems) ? rawItems : [rawItems];
    for (const item of itemsArray) {
      if (item.title && item.link && item.description && item.pubDate) {
        items.push({
          title: item.title,
          link: item.link,
          description: item.description,
          pubDate: item.pubDate,
        });
      }
    }
  }

  return {
    channel: {
      title: channel.title,
      link: channel.link,
      description: channel.description,
      item: items,
    },
  };
}
