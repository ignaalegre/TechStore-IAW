'use client'

import { useEffect, useState } from 'react'
import { subscribeUser, unsubscribeUserByEndpoint, deleteAllSubscriptions } from '@/app/actions/notifications/notificationsActions'
import { Button } from '@/components/ui/button'
import { toast } from 'react-hot-toast'

function urlBase64ToUint8Array(base64String: string) {
    const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
    const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')

    const rawData = window.atob(base64)
    const outputArray = new Uint8Array(rawData.length)

    for (let i = 0; i < rawData.length; ++i) {
        outputArray[i] = rawData.charCodeAt(i)
    }
    return outputArray
}

export default function PushSubscriptionManager() {
    const [isSubscribed, setIsSubscribed] = useState(false)
    const [isSupported, setIsSupported] = useState(false)

    useEffect(() => {
        if ('serviceWorker' in navigator && 'PushManager' in window) {
            setIsSupported(true)
            checkSubscription()
        }
    }, [])

    const checkSubscription = async () => {
        const registration = await navigator.serviceWorker.register('/sw.js', {
            scope: '/',
            updateViaCache: 'none',
        })
        const sub = await registration.pushManager.getSubscription()
        setIsSubscribed(!!sub)
    }

    const subscribe = async () => {
        try {
            const registration = await navigator.serviceWorker.ready
            const sub = await registration.pushManager.subscribe({
                userVisibleOnly: true,
                applicationServerKey: urlBase64ToUint8Array(
                    process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!
                ),
            })
            const serializedSub = JSON.parse(JSON.stringify(sub))
            await subscribeUser(serializedSub)
            setIsSubscribed(true)
            toast.success('Dispositivo suscripto')
        } catch (err) {
            console.error(err)
            toast.error('Error al suscribirse')
        }
    }

    const unsubscribe = async () => {
        const registration = await navigator.serviceWorker.ready
        const sub = await registration.pushManager.getSubscription()
        if (sub) {
            await sub.unsubscribe()
            await unsubscribeUserByEndpoint(sub.endpoint)
            setIsSubscribed(false)
            toast.success('Suscripción cancelada')
        }
    }

    const handleDeleteAll = async () => {
        try {
            const res = await deleteAllSubscriptions()
            if (res.success)
                toast.success('Todas las suscripciones eliminadas')
            else
                toast.error('Error en la server action')
        } catch (err) {
            toast.error('Error al eliminar las suscripciones')
        }
    }

    if (!isSupported) return null

    return (
        <div className="mt-6 border-t pt-6">
            <h3 className="text-xl font-mono text-muted-foreground mb-2">
                Notificaciones Push
            </h3>
            <div className="flex gap-4 flex-wrap">
                {isSubscribed ? (
                    <Button variant="destructive" onClick={unsubscribe}>
                        Cancelar suscripción del dispositivo
                    </Button>
                ) : (
                    <Button onClick={subscribe}>Suscribirse desde este dispositivo</Button>
                )}
                <Button variant="outline" onClick={handleDeleteAll}>
                    Eliminar todas mis suscripciones
                </Button>
            </div>
        </div>
    )
}
