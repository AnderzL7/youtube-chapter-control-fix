# Chrome Extension for fixing YouTube "View Chapter" button growing to max width

### Issue

For some reason the container for the "View Chapter" button in the YouTube controls has `flex-basis: 100%`.
This causes said container to grow to fill the available space between the left- and right controls, even though there is no obvious reason to do this.

This decision by YouTube in combination with the fact that the click event listner is on the container and not the button, makes it so that clicking the empty space between the controls scrolls down to the "Chapters" list.

This results in there being no quick way to focus the video to activate keyboard controls.

### Solution

This extension simply sets `flex-bais: auto` on the container, meaning it only takes up the space it needs, letting you click the free space to focus the video player.

<!-- ## Timeline  -->