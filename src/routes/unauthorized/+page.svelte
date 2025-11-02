<script>
    import { goto } from '$app/navigation';
</script>

<div class="unauthorized-container">
    <h1>Access Denied</h1>
    <p>You do not have permission to view this page.</p>
    <button on:click={() => goto('/')} class="back-button">
        Back to Home
    </button>
</div>

<style>
    .unauthorized-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        text-align: center;
        padding: 2rem;
    }

    h1 {
        font-size: 2.5rem;
        color: #e74c3c;
        margin-bottom: 1rem;
    }

    p {
        font-size: 1.2rem;
        color: #333;
        margin-bottom: 2rem;
    }

    .back-button {
        padding: 0.75rem 1.5rem;
        font-size: 1rem;
        background-color: #3498db;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        transition: background-color 0.3s;
    }

    .back-button:hover {
        background-color: #2980b9;
    }
</style>