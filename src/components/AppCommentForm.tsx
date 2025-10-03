// import { useActionState } from "react";
// import useAppToast from "@/app/utils/hooks/useAppToast";

// export default function AppMessageForm({
//   transactionId,
// }: {
//   transactionId: number;
// }) {
//   const appToast = useAppToast();
//   const [, saveMessageAction] = useActionState(
//     async (prevState: string | null, formData: FormData) => {
//       console.warn("AppMessageForm prevState never used", prevState)
//       const message = formData.get("message-input") as string;
//       const result = await patchTransactionItem({
//         id: transactionId,
//         property: "message",
//         value: message,
//       });

//       if (!result.ok) {
//         appToast("error Failed to update message");
//       }
//       appToast("success Message updated");

//       return "state updated";
//     },
//     null
//   );

//   return (
//     <div className="max-w-md mx-auto space-y-4 text-center">
//       <form action={saveMessageAction}>
//         <div className="mb-4 border border-gray-200 rounded-lg bg-gray-50 dark:bg-gray-700 dark:border-gray-600">
//           <div className="px-4 py-2 bg-white rounded-t-lg dark:bg-gray-800">
//             <label className="sr-only">Your Message</label>
//             <textarea
//               id="comment"
//               className="p-2 w-full h-36 text-sm text-gray-900 bg-white border-0 dark:bg-gray-800  dark:text-white dark:placeholder-gray-400 outline-primary"
//               placeholder="Write a comment..."
//               name="message-input"
//               required
//             ></textarea>
//           </div>
//           <div className="flex items-center justify-center px-3 py-2 border-t dark:border-gray-600 border-gray-200">
//             <button
//               type="submit"
//               className="hover-highlight inline-flex items-center py-2.5 px-4 text-xs font-medium text-center text-white bg-primary rounded-lg"
//             >
//               Post Message
//             </button>
//           </div>
//         </div>
//       </form>
//     </div>
//   );
// }
