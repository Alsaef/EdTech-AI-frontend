export const subscribeToStream = (url, token, onMessage, onError, onComplete) => {
  const eventSource = new EventSource(url, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  eventSource.onmessage = (event) => {
    onMessage(event.data)
  }

  eventSource.onerror = (error) => {
    onError(error)
    eventSource.close()
  }

  return {
    close: () => eventSource.close()
  }
}
