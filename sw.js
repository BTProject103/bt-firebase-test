// BINGO TACTICS 通知専用

self.addEventListener("push", (event) => {
    event.waitUntil(
        self.registration.showNotification(
            "BINGO TACTICS",
            {
                body: "対戦相手が入室しました！"
            }
        )
    );
});