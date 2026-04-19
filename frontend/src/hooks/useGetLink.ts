import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { links } from "../data/Sidebar";
import { LinkType } from "../types/Sidebar";

export const useGetLink = () => {
  const { pathname } = useLocation();
  const { id } = useParams();
  const [link, setLink] = useState<LinkType | null>(null);

  useEffect(() => {
    let p = id ? pathname.replace(id, ":id") : pathname;
    if (p.startsWith("/employee-portal")) {
      p = "/employee-portal";
    }
    setLink(getLink({ links, pathname: p }));
  }, [pathname, links, id]);

  return link;
};

const getLink = ({
  links,
  pathname,
  parent,
}: {
  links?: LinkType[];
  pathname: string;
  parent?: LinkType;
}): LinkType | null => {
  if (!links) return null;
  for (const link of links) {
    if (link.href === pathname)
      return { ...link, text: link.text || parent?.text, parent };

    if (link.links) {
      const result = getLink({ links: link.links, pathname, parent: link });
      if (result) return result;
    }
  }
  return null;
};
