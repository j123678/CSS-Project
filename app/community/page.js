/* Done By: Student ID: S10267388H 
   Student Name: Joel Tan 
   Implemented: Full development of the page, including layout, design, and functionality. 
*/

   "use client";
   import { useState, useEffect } from "react";
   import styles from "./Community.module.css";
   
   // Generate a random username (changes per session)
   const generateRandomUsername = () => {
     const adjectives = ["Cool", "Epic", "Brave", "Mysterious", "Sneaky", "Fierce"];
     const nouns = ["Traveler", "Paimon", "Dragon", "Swordsman", "Mage", "Warrior"];
     const randomAdjective = adjectives[Math.floor(Math.random() * adjectives.length)];
     const randomNoun = nouns[Math.floor(Math.random() * nouns.length)];
     const randomNumber = Math.floor(Math.random() * 1000);
     return `${randomAdjective}${randomNoun}${randomNumber}`;
   };
   
   // Always generate a new username for each session
   const sessionUsername = generateRandomUsername();
   
   export default function CommunityPage() {
     const [username] = useState(sessionUsername);
   
     // Load comments from localStorage
     const [comments, setComments] = useState(() => {
       const storedComments = localStorage.getItem("comments");
       return storedComments ? JSON.parse(storedComments) : [
         {
           id: 1,
           username: "Traveler123",
           date: "Feb 6, 2025",
           content: "Honkai Star Rail event is amazing! What are your thoughts?",
           likes: 12,
           replies: [],
         },
         {
           id: 2,
           username: "ZZZFan",
           date: "Feb 5, 2025",
           content: "Zenless Zone Zero has the best combat system!",
           likes: 20,
           replies: [],
         },
       ];
     });
   
     const [newComment, setNewComment] = useState("");
     const [replyText, setReplyText] = useState({});
   
     useEffect(() => {
       localStorage.setItem("comments", JSON.stringify(comments));
     }, [comments]);
   
     // Adding a new comment
     const handleAddComment = () => {
       if (newComment.trim() === "") return;
   
       const newCommentData = {
         id: Date.now(),
         username: username,
         date: new Date().toLocaleDateString("en-US", {
           month: "short",
           day: "numeric",
           year: "numeric",
         }),
         content: newComment,
         likes: 0,
         replies: [],
       };
   
       setComments([newCommentData, ...comments]);
       setNewComment("");
     };
   
     // Like a comment
     const handleLikeComment = (id) => {
       setComments(
         comments.map((comment) =>
           comment.id === id ? { ...comment, likes: comment.likes + 1 } : comment
         )
       );
     };
   
     // Allow users to delete only their own comments
     const handleDeleteComment = (id, commentUsername) => {
       if (commentUsername !== sessionUsername) return;
   
       const updatedComments = comments.filter(comment => comment.id !== id);
       setComments(updatedComments);
       localStorage.setItem("comments", JSON.stringify(updatedComments));
     };
   
     // Allow users to delete only their own replies
     const handleDeleteReply = (commentId, replyId, replyUsername) => {
       if (replyUsername !== sessionUsername) return;
   
       const updatedComments = comments.map((comment) => {
         if (comment.id === commentId) {
           return {
             ...comment,
             replies: comment.replies.filter(reply => reply.id !== replyId)
           };
         }
         return comment;
       });
   
       setComments(updatedComments);
       localStorage.setItem("comments", JSON.stringify(updatedComments));
     };
   
     // Replying to comments
     const handleReply = (commentId) => {
       if (!replyText[commentId]) return;
   
       const updatedComments = comments.map((comment) => {
         if (comment.id === commentId) {
           return {
             ...comment,
             replies: [
               ...comment.replies, 
               { id: Date.now(), username, content: replyText[commentId], likes: 0 }
             ]
           };
         }
         return comment;
       });
   
       setComments(updatedComments);
       localStorage.setItem("comments", JSON.stringify(updatedComments));
       setReplyText({ ...replyText, [commentId]: "" });
     };
   
     return (
       <div className={styles.container}>
         {/* Hero Section */}
         <header className={styles.heroSection}>
           <div className={styles.overlay}></div>
           <div className={styles.heroContent}>
             <h1>Community Hub</h1>
             <p>Connect with other players, share insights, and stay updated!</p>
           </div>
         </header>
   
         {/* Discussion Section */}
         <section className={styles.content}>
           <h2>General Discussions</h2>
           <p>Share your thoughts, feedback, and experiences with the community.</p>
   
           {/* Comment Input */}
           <div className={styles.commentBox}>
             <textarea
               className={styles.commentInput}
               placeholder="Write your message here..."
               value={newComment}
               onChange={(e) => setNewComment(e.target.value)}
             />
             <button className={styles.submitButton} onClick={handleAddComment}>
               Post
             </button>
           </div>
   
           {/* Comments Section */}
           <div className={styles.commentsContainer}>
             {comments.map((comment) => (
               <div key={comment.id} className={styles.comment}>
                 <div className={styles.commentHeader}>
                   <span className={styles.username}>{comment.username}</span>
                   <span className={styles.date}>{comment.date}</span>
                 </div>
                 <p className={styles.commentText}>{comment.content}</p>
   
                 {/* Comment Actions */}
                 <div className={styles.commentActions}>
                   <span className={styles.likeButton} onClick={() => handleLikeComment(comment.id)}>
                     ❤️ {comment.likes}
                   </span>
                   {comment.username === sessionUsername && (
                     <button className={styles.deleteButton} onClick={() => handleDeleteComment(comment.id, comment.username)}>
                       ❌ Delete
                     </button>
                   )}
                 </div>
   
                 {/* Replies Section */}
                 {comment.replies.length > 0 && (
                   <div className={styles.replies}>
                     {comment.replies.map((reply) => (
                       <div key={reply.id} className={styles.replyContainer}>
                         <span className={styles.username}>{reply.username} replied:</span>
                         <p className={styles.replyText}>{reply.content}</p>
                         <div className={styles.replyActions}>
                           <span className={styles.likeButton}>❤️ {reply.likes}</span>
                           {reply.username === sessionUsername && (
                             <button className={styles.deleteButton} onClick={() => handleDeleteReply(comment.id, reply.id, reply.username)}>
                               ❌ Delete
                             </button>
                           )}
                         </div>
                       </div>
                     ))}
                   </div>
                 )}
   
                 {/* Reply Input Box */}
                 <div className={styles.replyBox}>
                   <input
                     type="text"
                     placeholder="Write a reply..."
                     value={replyText[comment.id] || ""}
                     onChange={(e) => setReplyText({ ...replyText, [comment.id]: e.target.value })}
                   />
                   <button onClick={() => handleReply(comment.id)}>Reply</button>
                 </div>
               </div>
             ))}
           </div>
   
           {/* Discord Links Section */}
           <h2 className={styles.sectionTitle}>Join Our Discord Servers</h2>
           <div className={styles.linksContainer}>
             <div className={styles.linksGrid}>
               <div className={styles.linkBox}><a href="#">Honkai Star Rail Discord</a></div>
               <div className={styles.linkBox}><a href="#">Genshin Impact Discord</a></div>
               <div className={styles.linkBox}><a href="#">Zenless Zone Zero Discord</a></div>
             </div>
           </div>
   
           {/* Tier Lists Section */}
           <h2 className={styles.sectionTitle}>Tier Lists</h2>
           <div className={styles.linksContainer}>
             <div className={styles.linksGrid}>
               <div className={styles.linkBox}><a href="#">Honkai Star Rail Tier List</a></div>
               <div className={styles.linkBox}><a href="#">Genshin Impact Tier List</a></div>
               <div className={styles.linkBox}><a href="#">Zenless Zone Zero Tier List</a></div>
             </div>
           </div>
         </section>
       </div>
     );
   }
   