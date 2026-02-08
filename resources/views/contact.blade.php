@extends('layouts.main_layout')

@section('content')
<div class="main-container">
    <div class="contact-header-row">
        <h1>contact me.</h1>
        <a href="/home" class="back-home-link">
            <img src="/images/right-arrow.png" alt="Back" class="back-arrow">
            Go back to home
        </a>
    </div>
    <form method="POST" action="{{ route('contact.submit') }}" class="contact-form">
        @csrf
        <div class="contact-form-row">
            <input type="text" name="name" placeholder="Name" required>
            <input type="email" name="email" placeholder="Email" required>
        </div>
        <textarea name="message" placeholder="Drop a note with any website feedback or career opportunities, or just say hi. Where are you from? 😊" rows="5" required></textarea>
        @if(session('success'))
            <div style="color:green;text-align:center;">{{ session('success') }}</div>
        @endif
        @if($errors->any())
            <div style="color:red;text-align:center;">
                @foreach($errors->all() as $error)
                    <div>{{ $error }}</div>
                @endforeach
            </div>
        @endif
        <button type="submit">
            Send Message
            <img src="/images/send.png" alt="Send" class="send-icon">
        </button>
        <div class="privacy-note">
            By submitting this form, I agree to the <a href="/privacy">privacy policy</a>.
        </div>
    </form>
</div>
@endsection
