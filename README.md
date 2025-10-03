This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

# Router

- Any page inside of the app folder named page will be the index page
- e.g. /app/page.tsx is the root page /
- e.g. /app/account/page.tsx is the /account/ page
- e.g. /app/account/user/[id].tsx is the /account/user/12345/ page

## Example use of useRouter

- import { useRouter } from "next/navigation";
- const router = useRouter();
- router.push("link");
- router.replace("link");

- ## Example use of useParams
- import { useParams } from 'next/navigation'
- const params = useParams<{ id: string; slug: string }>()
- const { slug } = router.query;
- const { id } = router.query;
