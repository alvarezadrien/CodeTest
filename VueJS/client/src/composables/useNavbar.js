import { ref, onMounted, onBeforeUnmount } from "vue";

export function useNavbar() {
    const isOpen = ref(false);
    const isScrolled = ref(false);

    const close = () => (isOpen.value = false);
    const toggle = () => (isOpen.value = !isOpen.value);

    const onScroll = () => {
        isScrolled.value = window.scrollY > 10;
    };

    const onKeydown = (e) => {
        if (e.key === "Escape") close();
    };

    onMounted(() => {
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("keydown", onKeydown);
    });

    onBeforeUnmount(() => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("keydown", onKeydown);
    });

    return { isOpen, isScrolled, toggle, close };
}
