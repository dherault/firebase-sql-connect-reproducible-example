import { useState } from 'react'
import { PostType } from '@dataconnect/generated'
import { useCreatePost, useListPostsByType } from '@dataconnect/generated/react'

const POST_TYPES: PostType[] = [PostType.ARTICLE, PostType.IMAGE]

function randomContent(type: PostType): string {
  const seed = Math.random().toString(36).slice(2, 8)

  return type === PostType.IMAGE
    ? `https://picsum.photos/seed/${seed}/320/200`
    : `Article about ${seed}`
}

function App() {
  const [type, setType] = useState<PostType>(PostType.ARTICLE)

  const { data, isLoading, error } = useListPostsByType({ type })

  const createPost = useCreatePost()

  const posts = data?.posts ?? []

  return (
    <main className="app">
      <h1>Posts</h1>

      <div className="toolbar">
        <label>
          Type{' '}
          <select
            value={type}
            onChange={(e) => setType(e.target.value as PostType)}
          >
            {POST_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>

        <button
          onClick={() => createPost.mutate({ content: randomContent(type), type })}
          disabled={createPost.isPending}
        >
          {createPost.isPending ? 'Creating…' : `Create random ${type} post`}
        </button>
      </div>

      {isLoading && <p>Loading…</p>}
      {error && <p className="error">Error: {error.message}</p>}

      <ul className="posts">
        {posts.map((post) => (
          <li key={post.id} className="post">
            {post.type === PostType.IMAGE ? (
              <img src={post.content} alt="" />
            ) : (
              <span>{post.content}</span>
            )}
          </li>
        ))}

        {!isLoading && posts.length === 0 && (
          <li className="empty">No {type} posts yet.</li>
        )}
      </ul>
    </main>
  )
}

export default App
