

const PostedDate = (props) => {
    const daysAgo = () => {
        const datePosted = props.posted;
        const currentDate = new Date();
        const difference = currentDate - new Date(datePosted);

          const minutes = Math.floor(difference / (1000 * 60));
          const hours = Math.floor(difference / (1000 * 60 * 60));
          const days = Math.floor(difference / (1000 * 60 * 60 * 24));

         if (days > 0) return `${days} days ago`;
         if (hours > 0) return `${hours} hours ago`;
         if (minutes > 0) return `${minutes} minutes ago`;

         return "Just now";
      }
  return (
    <div>
        {daysAgo()}
    </div>
  )
}

export default PostedDate
