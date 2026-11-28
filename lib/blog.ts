'use server'

import { redirect } from 'next/navigation'

const posts: {
    title: string;
    content: string;
}[] = []

export async function getPosts() {
    return posts
}

export async function getPost(id: number) {
    return posts[id]
}

export async function createPost(form: FormData) {
    const title = form.get('title')
    const content = form.get('content')

    if (typeof title !== 'string' || !title.trim() ||
        typeof content !== 'string' || !content.trim()) {
        throw new Error('Invalid form data')
    }

    posts.push({
        title: title,
        content: content,
    })

    redirect('/blog')
}

export async function deletePost(id: number) {
    if (!Number.isInteger(id) || id < 0 || id >= posts.length) {
        throw new Error('Invalid post ID')
    }

    posts.splice(id, 1)
    redirect('/blog')
}

export async function editPost(form: FormData) {
    const id = Number(form.get('id'))
    const title = form.get('title')
    const content = form.get('content')

    if (!Number.isInteger(id) || id < 0 || id >= posts.length ||
        !form.get('id') ||
        typeof title !== 'string' || !title.trim() ||
        typeof content !== 'string' || !content.trim()) {
        throw new Error('Invalid form data')
    }

    posts[id] = {
        title: title,
        content: content,
    }

    redirect('/blog')
}