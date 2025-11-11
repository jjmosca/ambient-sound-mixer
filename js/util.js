export class Util {
    getSoundCard(soundId) {
        return document.querySelector(`[data-sound="${soundId}"]`);
    }

    getVolumeSlider(soundId) {
        const card = this.getSoundCard(soundId);
        return card?.querySelector('.volume-slider');
    }

    setVolumeToFifty(soundId, volume) {
        if (volume === 0) {
            volume = 50;
            this.ui.updateVolumeDisplay(soundId, volume);
        }

         return volume;
    }

    getEffectiveVolume(volume, masterVolume) {
        const effectiveVolume = (volume * masterVolume) / 100;
        return effectiveVolume / 100;
    }

    setAudioToEffectiveVolume(controller, soundId, volume, isPreset) {
        const audio = controller.soundManager.audioElements.get(soundId);
        if (audio) {
            audio.volume = this.getEffectiveVolume(volume, controller.masterVolume);

            if (isPreset) {
                audio.play();
                controller.ui.updateSoundPlayButton(soundId, true);
            }
        }
    }

    updatePlayButtonIcon(isPlaying, icon, card) {
        if (isPlaying) {
            icon.classList.replace('fa-play', 'fa-pause');
            card?.classList.add('playing');
        } else {
            icon.classList.replace('fa-pause', 'fa-play');
            card?.classList.remove('playing');
        }
    }

    formatTime(minutes, seconds) {
        return `${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`;
    }
}